import { AssessmentModel, type AssessmentDocument } from "@/api/v1/models/assessment.model";
import { SubjectModel } from "@/api/v1/models/subject.model";
import { CustomError } from "@/api/v1/utils";
import { CreateAssessmentInput } from "@/api/v1/utils/validators/assessments.validator";

const toJson = (doc: AssessmentDocument | null) => doc?.toJSON();

class AssessmentsServiceImpl {
  async listAll(subjectId?: string) {
    const filter: Record<string, any> = {};
    if (subjectId) {
      filter.subjectId = subjectId;
    }

    const assessments = await AssessmentModel.find(filter).sort({
      createdAt: -1,
    });
    return assessments.map((a) => toJson(a));
  }

  async create(input: CreateAssessmentInput) {
    const { subjectId, name, maxScore, weight } = input;

    const subject = await SubjectModel.findById(subjectId);
    if (!subject) {
      throw new CustomError("Subject not found", 404);
    }

    const existing = await AssessmentModel.findOne({
      subjectId,
      name,
    });
    if (existing) {
      throw new CustomError(
        "Assessment with this name already exists for the subject",
        400
      );
    }

    const created = await AssessmentModel.create({
      subjectId,
      name,
      maxScore,
      weight,
    });
    const fresh = await AssessmentModel.findById(created._id);
    return toJson(fresh);
  }
}

const AssessmentsService = new AssessmentsServiceImpl();
export default AssessmentsService;
