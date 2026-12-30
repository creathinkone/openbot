import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/runner";

export const messages = {
  "error.runner.fileTooLarge":
    "{path} 100 MB’tan büyük olduğu için {name} üzerinde kalıyor. OpenBot onu bu bilgisayara kopyalamadı.",
} as const satisfies PartialTranslation<typeof source>;
