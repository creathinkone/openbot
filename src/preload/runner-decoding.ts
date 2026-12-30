import {
  type ChatRunner,
  RUNNER_SSH_STAGES,
  type RunnerLook,
  type RunnerSharing,
  type RunnerSshAdded,
  type RunnerSshHost,
  type RunnerSshProgress,
  type RunnerSshRoute,
  type RunnerSummary,
} from "@openbot/contracts/ipc";
import { isBoolean, isDynamicRecord, isNumber, isOneOf, isString } from "@openbot/contracts/runtime-values";
import { decodeRunnerLooks } from "@openbot/contracts/team-protocol/runner-choices-v1";
import { RUNNER_PROVIDERS } from "@openbot/contracts/team-protocol/runner-v1";

function invalid(): never {
  throw new Error("Invalid runner response.");
}

function textOrNull(value: unknown): string | null {
  return value === null || isString(value) ? value : invalid();
}

export function decodeRunnerSummaries(value: unknown): RunnerSummary[] {
  if (!Array.isArray(value)) return invalid();
  return value.map((row: unknown) => {
    if (
      !isDynamicRecord(row) ||
      !isString(row.id) ||
      !isString(row.name) ||
      !isBoolean(row.online) ||
      !isBoolean(row.supported) ||
      !isBoolean(row.enabled) ||
      !Array.isArray(row.providers)
    )
      return invalid();
    const { id, name, online, supported, enabled } = row;
    return {
      id,
      name,
      online,
      supported,
      enabled,
      providers: row.providers.filter((provider) => isOneOf(RUNNER_PROVIDERS, provider)),
    };
  });
}

export function decodeChatRunner(value: unknown): ChatRunner | null {
  if (value === null) return null;
  if (!isDynamicRecord(value) || !isString(value.homeName)) return invalid();
  const { sync } = value;
  if (sync !== null && (!isDynamicRecord(sync) || !isNumber(sync.done) || !isNumber(sync.total))) return invalid();
  return {
    agentRunnerId: textOrNull(value.agentRunnerId),
    runnerId: textOrNull(value.runnerId),
    runnerName: textOrNull(value.runnerName),
    homeName: value.homeName,
    sync:
      isDynamicRecord(sync) && isNumber(sync.done) && isNumber(sync.total)
        ? { done: sync.done, total: sync.total }
        : null,
    problem: textOrNull(value.problem),
  };
}

export function decodeRunnerLookList(value: unknown): RunnerLook[] {
  return decodeRunnerLooks({ looks: value }).looks;
}

export function decodeRunnerSharing(value: unknown): RunnerSharing | null {
  if (value === null) return null;
  return isDynamicRecord(value) && isBoolean(value.enabled) ? { enabled: value.enabled } : invalid();
}

export function decodeChosenRunner(value: unknown): ChatRunner {
  return decodeChatRunner(value) ?? invalid();
}

export function decodeSavedRunnerSharing(value: unknown): RunnerSharing {
  return decodeRunnerSharing(value) ?? invalid();
}

export function decodeRunnerSshRoute(value: unknown): RunnerSshRoute {
  if (
    !isDynamicRecord(value) ||
    !isString(value.serverId) ||
    !isString(value.address) ||
    !isBoolean(value.connected) ||
    !isBoolean(value.refused)
  )
    return invalid();
  const { serverId, address, connected, refused } = value;
  return { serverId, address, connected, problem: textOrNull(value.problem), refused };
}

export function decodeRunnerSshHosts(value: unknown): RunnerSshHost[] {
  if (!Array.isArray(value)) return invalid();
  return value.map((host: unknown) =>
    isDynamicRecord(host) && isString(host.name) ? { name: host.name, detail: textOrNull(host.detail) } : invalid(),
  );
}

export function decodeRunnerSshRoutes(value: unknown): RunnerSshRoute[] {
  return Array.isArray(value) ? value.map(decodeRunnerSshRoute) : invalid();
}

export function decodeRunnerSshAdded(value: unknown): RunnerSshAdded {
  if (!isDynamicRecord(value)) return invalid();
  if (value.state === "notInstalled" || value.state === "signedOut") return { state: value.state };
  if (value.state === "unknownHost" && isString(value.fingerprint) && isBoolean(value.changed))
    return { state: "unknownHost", fingerprint: value.fingerprint, changed: value.changed };
  return value.state === "added" && isString(value.serverId) ? { state: "added", serverId: value.serverId } : invalid();
}

export function decodeRunnerSshProgress(value: unknown): RunnerSshProgress {
  if (!isDynamicRecord(value) || !isOneOf(RUNNER_SSH_STAGES, value.stage)) return invalid();
  return { stage: value.stage, detail: textOrNull(value.detail) };
}
