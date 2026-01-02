import { Context } from "hono";
import AssessmentsService from "@/api/v1/services/assessments/assessments.service";
import { respond } from "@/api/v1/utils/respond";
import {
  CreateAssessmentInput,
  ListAssessmentsQueryInput,
} from "@/api/v1/utils/validators/assessments.validator";

export const listAssessments = async (c: Context) => {
  const query = (c.req as any).valid("query") as ListAssessmentsQueryInput;
  const assessments = await AssessmentsService.listAll(query.subjectId);
  return respond(c, 200, "Assessments fetched", assessments);
};

export const createAssessment = async (c: Context) => {
  const body = (c.req as any).valid("json") as CreateAssessmentInput;
  const assessment = await AssessmentsService.create(body);
  return respond(c, 201, "Assessment created", assessment);
};
