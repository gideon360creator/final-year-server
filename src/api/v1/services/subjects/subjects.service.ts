import { AssessmentModel } from "@/api/v1/models/assessment.model";
import { GradeModel } from "@/api/v1/models/grade.model";
import { SubjectModel, type SubjectDocument } from "@/api/v1/models/subject.model";
import { CustomError } from "@/api/v1/utils";

export type CreateSubjectInput = {
  name: string;
  code: string;
};

export type UpdateSubjectInput = {
  name?: string;
  code?: string;
};

const toJson = (doc: SubjectDocument | null) => doc?.toJSON();

class SubjectsServiceImpl {
  async listAll() {
    const subjects = await SubjectModel.find().sort({ createdAt: -1 });
    return subjects.map((s) => toJson(s));
  }

  async create(input: CreateSubjectInput) {
    const { name, code } = input;
    const existing = await SubjectModel.findOne({ code });
    if (existing) {
      throw new CustomError("Subject code already exists", 400);
    }
    const created = await SubjectModel.create({ name, code });
    const fresh = await SubjectModel.findById(created._id);
    return toJson(fresh);
  }

  async update(id: string, input: UpdateSubjectInput) {
    const subject = await SubjectModel.findById(id);
    if (!subject) {
      throw new CustomError("Subject not found", 404);
    }

    if (input.code) {
      const conflict = await SubjectModel.findOne({
        code: input.code,
        _id: { $ne: id },
      });
      if (conflict) {
        throw new CustomError("Subject code already exists", 400);
      }
      subject.code = input.code;
    }

    if (input.name) {
      subject.name = input.name;
    }

    await subject.save();
    return toJson(subject);
  }

  async deleteById(id: string) {
    const subject = await SubjectModel.findById(id);
    if (!subject) {
      throw new CustomError("Subject not found", 404);
    }

    const assessmentIds = await AssessmentModel.find({
      subjectId: subject._id,
    }).distinct("_id");

    if (assessmentIds.length > 0) {
      await GradeModel.deleteMany({ assessmentId: { $in: assessmentIds } });
    }

    await AssessmentModel.deleteMany({ subjectId: subject._id });
    await subject.deleteOne();
    return true;
  }
}

const SubjectsService = new SubjectsServiceImpl();
export default SubjectsService;
