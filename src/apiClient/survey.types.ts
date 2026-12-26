/// get survey form data

export type SurveyQuestion = {
    questionId: number;
    questionText: string;
}

export type IbadanBranch = {
    ibadanBranchId: number;
    ibadanBranchName: string;
}

export type GetSurveyQuestionsResponse =
    | {
        success: true;
        questions: SurveyQuestion[];
        branches: IbadanBranch[];
    }
    | {
        success: false;
        debug?: object;
    }

/// submit survey response

export type SubmitSurveyResponseRequest = {
    ibadanBranchId: number;
    answers: { questionId: number; answer: string }[];
}

export type SubmitSurveyResponseResponse =
    | {
        success: true;
    }
    | {
        success: false;
        clientMessage?: string;
        debug?: object;
    }

/// get survey responses

export type SurveyResponseItem = {
    responseId: number;
    submissionId: string;
    ibadanBranchId: number;
    branchName: string;
    questionText: string;
    answer: string;
    createdAt: string;
}

export type GetSurveyResponsesResponse =
    | {
        success: true;
        responses: SurveyResponseItem[];
    }
    | {
        success: false;
        debug?: object;
    }