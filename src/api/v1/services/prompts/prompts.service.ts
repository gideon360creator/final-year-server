import fs from "fs/promises";
import path from "path";
import { env } from "@/api/v1/utils/env";
import { CustomError } from "@/api/v1/utils";

class PromptsServiceImpl {
  async getPrompts() {
    const configured = env.PROMPTS_PATH;
    const fallback = path.resolve(process.cwd(), "../../400lvl_project/AI_PROMPTS.md");
    const targetPath = configured || fallback;

    const resolved = path.isAbsolute(targetPath)
      ? targetPath
      : path.resolve(process.cwd(), targetPath);

    try {
      const content = await fs.readFile(resolved, "utf-8");
      return { content };
    } catch (err: any) {
      const message =
        err?.code === "ENOENT"
          ? "Prompts file not found"
          : "Failed to read prompts file";
      throw new CustomError(message, 500, { error: err?.message });
    }
  }
}

const PromptsService = new PromptsServiceImpl();
export default PromptsService;
