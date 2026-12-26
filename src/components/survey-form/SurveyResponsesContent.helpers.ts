import { SurveyResponseItem } from "../../apiClient/survey.types";

export type SurveySubmission = {
    submissionId: string;
    ibadanBranchId: number;
    branchName: string;
    answers: SurveyAnswer[];
    createdAt: string;
}

export type SurveyAnswer = {
    questionText: string;
    answer: string;
}


/// helpers
/**
 * groups responses that were submitted together.
 */
export const groupBySubmission = (
    responses: SurveyResponseItem[]
): SurveySubmission[] => {
    const map = new Map<string, SurveySubmission>();

    for (const r of responses) {
        if (!map.has(r.submissionId)) {
            map.set(r.submissionId, {
                submissionId: r.submissionId,
                ibadanBranchId: r.ibadanBranchId,
                branchName: r.branchName,
                answers: [],
                createdAt: r.createdAt,
            });
        }

        map.get(r.submissionId)!.answers.push({
            questionText: r.questionText,
            answer: r.answer,
        });
    }

    return Array.from(map.values());
}