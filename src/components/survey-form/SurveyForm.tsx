import { VStack } from "@chakra-ui/react";
import { SurveyQuestion, IbadanBranch } from "../../apiClient/survey.types";
import SurveyFormHeader from "./SurveyFormHeader";
import SurveyFormContent from "./SurveyFormContent";
import { useState } from "react";
import AppTabsAndContent from "../util/AppTabsAndContent";
import SurveyResponsesContent from "./SurveyResponsesContent";


type SurveyTab = "form" | "responses";

interface Props {
    questions: SurveyQuestion[];
    branches: IbadanBranch[];
}

const SurveyForm = ({
    questions,
    branches,
}: Props) => {
    const [selectedTab, setSelectedTab] = useState<SurveyTab>("form");

    return (
        <VStack
            gap={4}
            h={"100%"}
            w={"100%"}
        >
            <SurveyFormHeader />
            <AppTabsAndContent
                tabs={[
                    { key: "form", label: "fill survey" },
                    { key: "responses", label: "responses" },
                ]}
                selectedTab={selectedTab}
                onSelectTab={setSelectedTab}
            >
                {(tab) => {
                    if (tab === "form") return (
                        <SurveyFormContent
                            questions={questions}
                            branches={branches}
                        />
                    );
                    if (tab === "responses") return (
                        <SurveyResponsesContent />
                    );
                    return null;
                }}
            </AppTabsAndContent>
        </VStack>
    );
}

export default SurveyForm;