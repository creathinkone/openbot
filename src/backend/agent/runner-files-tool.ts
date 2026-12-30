import { isAbsolute } from "node:path";
import { type AgentSummary, workspaceAccessEnforced } from "@openbot/contracts/ipc";
import { isRunnerPath } from "@openbot/contracts/team-protocol/runner-v1";
import { Effect } from "effect";
import type { DynamicToolResult } from "../protocol";
import type { RunnerFailure } from "../runners/runner-failure";
import type { FetchedFiles } from "../runners/runner-service";
import { openBotToolFailure, openBotToolResult } from "./openbot-tool-result";

export interface AgentFilesPort {
  fetch(owner: AgentSummary, reader: AgentSummary, path: string): Effect.Effect<FetchedFiles, RunnerFailure>;
}

export const handleGetAgentFiles = Effect.fn("RunnerFilesTool.handle")(function* (
  request: { agentId: string; path: string },
  reader: AgentSummary | undefined,
  agents: readonly AgentSummary[],
  files: AgentFilesPort | null,
) {
  const isOwn = reader !== undefined && request.agentId === reader.id;
  if (!isRunnerPath(request.path) && !(isOwn && isAbsolute(request.path)))
    return openBotToolFailure("Give a path inside the workspace of the agent, such as reports/may.md.");
  if (!files || !reader) return openBotToolFailure("This OpenBot has no runners. Open the file at its own path.");
  if (!isOwn && workspaceAccessEnforced(reader))
    return openBotToolFailure(
      "You can use only your workspace and the shared folder. Ask the agent to share the file.",
    );
  const owner = isOwn ? reader : agents.find((agent) => agent.id === request.agentId);
  if (!owner) return openBotToolFailure("No agent has this id. Call list_agents.");
  return yield* files.fetch(owner, reader, request.path).pipe(
    Effect.map(
      ({ path, files: count, copy, arriving }): DynamicToolResult =>
        openBotToolResult({
          path,
          files: count,
          ...(arriving
            ? {
                arriving: `${megabytes(arriving.done)} of ${megabytes(arriving.total)} MB`,
                note: "The file is not complete yet. Call this again with the same path until this note is gone, then open the file.",
              }
            : {}),
          ...(copy
            ? {
                note: "This is a copy. Your changes to it do not reach the agent. Put changed files in the shared folder.",
              }
            : {}),
        }),
    ),
    Effect.catch(({ cause }) =>
      Effect.succeed(openBotToolFailure(cause instanceof Error ? cause.message : String(cause))),
    ),
  );
});

const LISTED_FILES = 20;

function megabytes(bytes: number): number {
  return Math.ceil(bytes / (1024 * 1024));
}

function bigFiles(files: readonly { path: string; size: number }[]): string[] {
  const rule =
    "Files over 20 MB are not on your computer until you ask for them. In their place is a small text file with the same name and .not-copied at the end. Before you use such a file, or say that a file does not exist, get it: call openbot.read_agent with only its path. It then stays on your computer, and your changes to it are copied as usual.";
  if (files.length === 0) return [rule];
  const shown = files
    .slice(0, LISTED_FILES)
    .map(({ path, size }) => `- ${JSON.stringify(path)} (${megabytes(size)} MB)`);
  const more =
    files.length > LISTED_FILES ? [`- and ${files.length - LISTED_FILES} more, each with a .not-copied file`] : [];
  return [rule, "These files exist, but were not on your computer when this chat session started:", ...shown, ...more];
}

export const DELEGATION_ON_RUNNER_REFUSED =
  "openbot.delegate_task starts a subagent on the OpenBot computer, not on yours, so it cannot work with your files or commands. Use your own subagents, do the task yourself, or call it again with tools: false for pure reasoning.";

export function runnerInstructions(
  runnerName: string,
  homeName: string,
  notCopied: readonly { path: string; size: number }[],
): string {
  return [
    "## Your computer",
    `You run on the computer "${runnerName}". OpenBot itself runs on "${homeName}".`,
    "Your commands, files and git act on your computer. OpenBot copies your workspace and the shared folder between the two computers before, during and after each turn, so use them for every file that must stay. node_modules, virtual environments and caches are not copied. A new file over 100 MB that you make also stays on your computer: tell the user.",
    ...bigFiles(notCopied),
    `Every other folder of the user, also one that the user gave you, is only on "${homeName}". You cannot read or change it from your computer: say so when a task needs it.`,
    "OpenBot tools, connected apps and the browser act on the OpenBot computer, not on yours. Memories and chats are the same for all agents.",
    `Another agent's workspace is not on your computer. Get its files with openbot.read_agent: pass its agentId and path, such as reports/may.md.`,
  ].join("\n");
}
