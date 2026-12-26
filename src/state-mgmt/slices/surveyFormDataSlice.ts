import { StateCreator } from "zustand";
import { SurveyQuestion, IbadanBranch } from "../../apiClient/survey.types";
import { yc26DataSource } from "../../apiClient/yc26DataSource";

export type SurveyFormDataState =
    | { kind: 'idle' }
    | { kind: 'fetching' }
    | {
        kind: 'success';
        questions: SurveyQuestion[];
        branches: IbadanBranch[];
    }
    | { kind: 'error' }

export interface SurveyFormDataSlice {
    surveyFormDataState: SurveyFormDataState;
    fetchSurveyFormData: () => Promise<void>;
}

export const createSurveyFormDataSlice: StateCreator<SurveyFormDataSlice> = (
    set
) => {
    const fetchSurveyFormData = async () => {
        set({ surveyFormDataState: { kind: 'fetching' } });

        const res = await yc26DataSource.getSurveyFormData();

        if (res == null || !res.success) {
            set({ surveyFormDataState: { kind: 'error' } });
            return;
        }

        set({
            surveyFormDataState: {
                kind: 'success',
                questions: res.questions,
                branches: res.branches,
            }
        });
    };

    return {
        surveyFormDataState: { kind: 'idle' },
        fetchSurveyFormData,
    };
}