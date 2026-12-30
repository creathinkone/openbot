### Changed

- Local MCP servers of ChatGPT (Codex) agents give their full reply again, as in 0.97.0. Large
  replies from web MCP servers still come in pages.

### Fixed

- Keep a ChatGPT (Codex) agent working when another agent starts its chat at the same time. Before,
  with a local MCP server, the first agent could stop in the middle of its answer with "Codex could
  not load the settings of your ChatGPT account".
