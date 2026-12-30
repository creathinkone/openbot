import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "{path} supera 100 MB, quindi resta su {name}. OpenBot non lo ha copiato su questo computer.",
} as const satisfies PartialTranslation<typeof source>;
