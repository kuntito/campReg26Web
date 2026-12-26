import { StateCreator } from "zustand";
import { SubmitSurveyResponseRequest, SurveyResponseItem } from "../../apiClient/survey.types";
import { yc26DataSource } from "../../apiClient/yc26DataSource";

export type SubmitSurveyStatus =
    | { kind: 'idle' }
    | { kind: 'awaiting response' }
    | { kind: 'success' }
    | {
        kind: 'error';
        reason: string;
    }

export type FetchResponsesStatus =
    | { kind: 'idle' }
    | { kind: 'fetching' }
    | { kind: 'success' }
    | { kind: 'error' }

export interface SubmitSurveySlice {
    submitSurveyStatus: SubmitSurveyStatus;
    submitSurvey: (
        reqBody: SubmitSurveyResponseRequest,
        branchName: string,
        questionTexts: Record<number, string>,
    ) => Promise<void>;
    resetSubmitSurveyStatus: () => void;

    fetchResponsesStatus: FetchResponsesStatus;
    surveyResponses: SurveyResponseItem[];
    fetchSurveyResponses: () => Promise<void>;
}

export const createSubmitSurveySlice: StateCreator<SubmitSurveySlice> = (set, get) => {

    const submitSurvey = async (
        reqBody: SubmitSurveyResponseRequest,
        branchName: string,
        questionTexts: Record<number, string>,
    ) => {
        set({ submitSurveyStatus: { kind: 'awaiting response' } });

        const res = await yc26DataSource.submitSurveyResponse(reqBody);

        if (res == null || !res.success) {
            set({
                submitSurveyStatus: {
                    kind: 'error',
                    reason: res == null || res.clientMessage == undefined
                        ? "submission failed" : res.clientMessage,
                }
            });
            return;
        }

        const submissionId = crypto.randomUUID();
        const now = new Date().toISOString();

        const newItems: SurveyResponseItem[] = reqBody.answers.map(a => ({
            responseId: -1,
            submissionId: submissionId,
            ibadanBranchId: reqBody.ibadanBranchId,
            branchName: branchName,
            questionText: questionTexts[a.questionId],
            answer: a.answer,
            createdAt: now,
        }));

        set({
            submitSurveyStatus: { kind: 'success' },
            surveyResponses: [...newItems, ...get().surveyResponses],
        });
    };

    const resetSubmitSurveyStatus = () => {
        set({ submitSurveyStatus: { kind: 'idle' } });
    };

    const fetchSurveyResponses = async () => {
        set({ fetchResponsesStatus: { kind: 'fetching' } });

        const res = await yc26DataSource.getSurveyResponses();

        if (res == null || !res.success) {
            set({ fetchResponsesStatus: { kind: 'error' } });
            return;
        }

        set({
            fetchResponsesStatus: { kind: 'success' },
            surveyResponses: res.responses,
        });
    };

    return {
        submitSurveyStatus: { kind: 'idle' },
        submitSurvey,
        resetSubmitSurveyStatus,

        fetchResponsesStatus: { kind: 'idle' },
        surveyResponses: [],
        fetchSurveyResponses,
    };
}