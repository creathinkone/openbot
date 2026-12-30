import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "Plik {path} ma ponad 100 MB, więc zostaje na komputerze {name}. OpenBot nie skopiował go na ten komputer.",
} as const satisfies PartialTranslation<typeof source>;
