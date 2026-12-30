import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "{path} is groter dan 100 MB en blijft daarom op {name}. OpenBot heeft het niet naar deze computer gekopieerd.",
} as const satisfies PartialTranslation<typeof source>;
