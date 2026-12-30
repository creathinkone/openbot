### Fixed

- After Claude's safety check refuses a message, your next messages now also work when the agent
  already used tools for that message. Before, Claude got the refused message again with each new
  message, so a channel or chat stayed blocked until you started a new conversation. The refused
  message stays on screen. The agent forgets its steps for it, but changed files stay, and the agent
  is told to check them before it repeats work. A message that you send while the agent works can still
  block the channel: then start a new conversation in Channel settings.
- When Claude's safety check refuses a turn that finished background work started, the chat shows what
  to do next, not a technical error. On a server, both fixes need the new version on the server.
