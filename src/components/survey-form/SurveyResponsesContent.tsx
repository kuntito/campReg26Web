import { useEffect, useMemo, useState } from "react";
import { VStack, Text, Box, HStack } from "@chakra-ui/react";
import useAppStore from "../../state-mgmt/appStore";
import CenterSpinner from "../util/CenterSpinner";
import ActionRefetchForm from "../registration-form/campers/ActionRefetchForm";
import { groupBySubmission } from "./SurveyResponsesContent.helpers";
import DropdownField from "../registration-form/input-fields/DropdownField";
import SurveySubmissionCard from "./SurveySubmissionCard";


const SurveyResponsesContent = () => {
    const fetchResponsesStatus = useAppStore(s => s.fetchResponsesStatus);
    const surveyResponses = useAppStore(s => s.surveyResponses);
    const fetchSurveyResponses = useAppStore(s => s.fetchSurveyResponses);

    const surveyFormDataState = useAppStore(s => s.surveyFormDataState);
    const branches = surveyFormDataState.kind === 'success' ? surveyFormDataState.branches : [];
    const allBranchIds = branches.map(b => b.ibadanBranchId);

    const [branchFilter, setBranchFilter] = useState<number | null>(null);

    useEffect(() => {
        fetchSurveyResponses();
    }, []);

    const submissions = useMemo(() => {
        const groupedResponses = groupBySubmission(surveyResponses);

        const filtered = branchFilter == null
            ? groupedResponses
            : groupedResponses.filter(s => s.ibadanBranchId === branchFilter);

        return filtered.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }, [surveyResponses, branchFilter]);

    if (fetchResponsesStatus.kind === 'fetching') return <CenterSpinner />;
    if (fetchResponsesStatus.kind === 'error') return (
        <ActionRefetchForm
            retryAction={() => fetchSurveyResponses()}
        />
    );


    const countLabel = submissions.length === 1
        ? "1 response"
        : `${submissions.length} responses`;

    return (
        <VStack
            gap={"12px"}
            w={"100%"}
            h={"100%"}
            overflow={"hidden"}
            p={"16px"}
        >
            <DropdownField
                label="All branches"
                floatingLabel="branch"
                options={branches.map(b => ({
                    id: b.ibadanBranchId,
                    label: b.ibadanBranchName,
                }))}
                selectedId={branchFilter}
                onSelect={(id) => setBranchFilter(id)}
            />

            <HStack
                w={"full"}
                justifyContent={"end"}
            >
                <Text fontSize={"13px"} color={"palette.roomAlpha"}>
                    {countLabel}
                </Text>
            </HStack>
            <Box
                flex={1}
                overflowY={"auto"}
                w={"full"}
                sx={{
                    '&::-webkit-scrollbar': {
                        width: '4px',
                    },
                    '&::-webkit-scrollbar-track': {
                        bg: 'transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        bg: 'palette.skylar',
                        borderRadius: '4px',
                    },
                }}
            >
                <VStack
                    gap={"16px"}
                    w={"full"}
                >
                    {submissions.map(s => (
                        <SurveySubmissionCard
                            key={s.submissionId}
                            submission={s}
                            allBranchIds={allBranchIds}
                        />
                    ))}
                </VStack>
            </Box>
        </VStack>
    );
}

export default SurveyResponsesContent