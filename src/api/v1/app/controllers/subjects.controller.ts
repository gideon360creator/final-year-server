import { Context } from "hono";
import SubjectsService from "@/api/v1/services/subjects/subjects.service";
import { respond } from "@/api/v1/utils/respond";
import {
  CreateSubjectInput,
  UpdateSubjectInput,
  SubjectIdParamInput,
} from "@/api/v1/utils/validators/subjects.validator";

export const listSubjects = async (c: Context) => {
  const subjects = await SubjectsService.listAll();
  return respond(c, 200, "Subjects fetched", subjects);
};

export const createSubject = async (c: Context) => {
  const body = (c.req as any).valid("json") as CreateSubjectInput;
  const subject = await SubjectsService.create(body);
  return respond(c, 201, "Subject created", subject);
};

export const updateSubject = async (c: Context) => {
  const { id } = (c.req as any).valid("param") as SubjectIdParamInput;
  const body = (c.req as any).valid("json") as UpdateSubjectInput;
  const subject = await SubjectsService.update(id, body);
  return respond(c, 200, "Subject updated", subject);
};

export const deleteSubject = async (c: Context) => {
  const { id } = (c.req as any).valid("param") as SubjectIdParamInput;
  await SubjectsService.deleteById(id);
  return respond(c, 200, "Subject deleted");
};
