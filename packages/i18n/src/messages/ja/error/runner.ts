import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "{path} は 100 MB を超えるため、{name} に残ります。OpenBot はこのコンピュータにコピーしませんでした。",
} as const satisfies PartialTranslation<typeof source>;
