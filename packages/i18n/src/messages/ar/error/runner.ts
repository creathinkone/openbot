import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "حجم {path} أكبر من 100 ميغابايت، لذلك يبقى على {name}. لم ينسخه OpenBot إلى هذا الكمبيوتر.",
} as const satisfies PartialTranslation<typeof source>;
