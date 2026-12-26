import { VStack, Text } from "@chakra-ui/react";
import { SurveyAnswer } from "./SurveyResponsesContent.helpers";


interface Props {
    answer: SurveyAnswer;
}

const SurveyAnswerRow = ({ answer }: Props) => {
    return (
        <VStack
            w={"full"}
            gap={"2px"}
            alignItems={"flex-start"}
            py={"8px"}
        >
            <Text
                textStyle={"hush"}
                color={"palette.unit"}
            >
                {answer.questionText}
            </Text>
            <Text textStyle={"orion"} color={"palette.telli"}>
                {answer.answer}
            </Text>
        </VStack>
    );
}

export default SurveyAnswerRow;