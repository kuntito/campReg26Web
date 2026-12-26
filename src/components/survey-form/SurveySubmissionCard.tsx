import { VStack, HStack, Text } from "@chakra-ui/react";
import DividerJoin from "../util/DividerJoin";
import { SurveySubmission } from "./SurveyResponsesContent.helpers";
import SurveyAnswerRow from "./SurveyAnswerRow";

interface Props {
    submission: SurveySubmission;
    allBranchIds: number[];
}

const SurveySubmissionCard = ({
    submission,
    allBranchIds
}: Props) => {
    const date = new Date(submission.createdAt).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).replace(/(\w{3})/, "$1,");

    const bg = getBranchColor(submission.ibadanBranchId, allBranchIds);
    const fg = "white";

    return (
        <VStack
            w={"full"}
            gap={"12px"}
            borderRadius={"16px"}
            borderWidth={"1px"}
            borderColor={"E2E8F0"}
            bg={"palette.branch"}
            px={"16px"}
            py={"8px"}
        >
            <HStack
                w={"full"}
                justifyContent={"space-between"}
            >
                <Text
                    textStyle={"hush"}
                    color={fg}
                    bg={bg}
                    px={"10px"}
                    py={"2px"}
                    borderRadius={"12px"}
                >
                    {submission.branchName}
                </Text>
                <Text textStyle={"hush"} color={"palette.roomAlpha"}>
                    {date}
                </Text>
            </HStack>

            <DividerJoin
                items={submission.answers.map((a, idx) => (
                    <SurveyAnswerRow key={idx} answer={a} />
                ))}
            />
        </VStack>
    );
}

export default SurveySubmissionCard;


const BRANCH_COLORS = [
    "#4A90D9",
    "#D97B4A",
    "#6BBF8A",
    "#D94A6B",
    "#9B6BD9",
];

const getBranchColor = (branchId: number, allBranchIds: number[]): string => {
    const sorted = [...allBranchIds].sort((a, b) => a - b);
    const index = sorted.indexOf(branchId);
    return BRANCH_COLORS[index % BRANCH_COLORS.length];
};