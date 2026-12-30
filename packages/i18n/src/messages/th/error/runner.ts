import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge": "{path} มีขนาดเกิน 100 MB จึงยังอยู่บน {name} OpenBot ไม่ได้คัดลอกไปยังคอมพิวเตอร์เครื่องนี้",
} as const satisfies PartialTranslation<typeof source>;
