import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "{path} ist über 100 MB groß und bleibt deshalb auf {name}. OpenBot hat die Datei nicht auf diesen Computer kopiert.",
} as const satisfies PartialTranslation<typeof source>;
