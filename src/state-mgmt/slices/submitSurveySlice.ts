import { StateCreator } from "zustand";
import { SubmitSurveyResponseRequest } from "../../apiClient/survey.types";
import { yc26DataSource } from "../../apiClient/yc26DataSource";

export type SubmitSurveyStatus =
    | { kind: 'idle' }
    | { kind: 'awaiting response' }
    | { kind: 'success' }
    | {
        kind: 'error';
        reason: string;
    }

export interface SubmitSurveySlice {
    submitSurveyStatus: SubmitSurveyStatus;
    submitSurvey: (reqBody: SubmitSurveyResponseRequest) => Promise<void>;
    resetSubmitSurveyStatus: () => void;
}

export const createSubmitSurveySlice: StateCreator<SubmitSurveySlice> = (
    set
) => {
    const submitSurvey = async (reqBody: SubmitSurveyResponseRequest) => {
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

        set({ submitSurveyStatus: { kind: 'success' } });
    };

    const resetSubmitSurveyStatus = () => {
        set({ submitSurveyStatus: { kind: 'idle' } });
    };

    return {
        submitSurveyStatus: { kind: 'idle' },
        submitSurvey,
        resetSubmitSurveyStatus,
    };
}