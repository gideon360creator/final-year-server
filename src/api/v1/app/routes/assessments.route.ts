import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import {
  createAssessment,
  listAssessments,
} from "@/api/v1/app/controllers/assessments.controller";
import {
  createAssessmentSchema,
  listAssessmentsQuerySchema,
} from "@/api/v1/utils/validators/assessments.validator";
import {
  authMiddleware,
  lecturerOnly,
} from "@/api/v1/app/middlewares/auth.middleware";

const router = new Hono();

router.use(authMiddleware);

router.get("/", zValidator("query", listAssessmentsQuerySchema), listAssessments);

router.use(lecturerOnly);

router.post("/", zValidator("json", createAssessmentSchema), createAssessment);

export default router;
