import { useEffect } from "react";
import useAppStore from "../../state-mgmt/appStore";
import CenterSpinner from "../util/CenterSpinner";
import ActionRefetchForm from "../registration-form/campers/ActionRefetchForm";
import SurveyForm from "../survey-form/SurveyForm";

const SurveyScreen = () => {
    const surveyFormDataState = useAppStore(s => s.surveyFormDataState);
    const fetchSurveyFormData = useAppStore(s => s.fetchSurveyFormData);

    useEffect(() => {
        fetchSurveyFormData();
    }, []);

    if (surveyFormDataState.kind === 'idle') return null;
    if (surveyFormDataState.kind === 'fetching') return <CenterSpinner />;
    if (surveyFormDataState.kind === 'error') return (
        <ActionRefetchForm
            retryAction={() => {
                fetchSurveyFormData();
            }}
        />
    );

    return (
        <SurveyForm
            questions={surveyFormDataState.questions}
            branches={surveyFormDataState.branches}
        />
    );
}

export default SurveyScreen;