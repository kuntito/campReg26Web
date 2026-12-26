import { VStack } from "@chakra-ui/react";
import { SurveyQuestion, IbadanBranch } from "../../apiClient/survey.types";
import SurveyFormHeader from "./SurveyFormHeader";
import SurveyFormContent from "./SurveyFormContent";


interface Props {
    questions: SurveyQuestion[];
    branches: IbadanBranch[];
}

const SurveyForm = ({
    questions,
    branches,
}: Props) => {
    return (
        <VStack
            gap={0}
            h={"100%"}
            w={"100%"}
        >
            <SurveyFormHeader />
            <SurveyFormContent
                questions={questions}
                branches={branches}
            />
        </VStack>
    );
}

export default SurveyForm;