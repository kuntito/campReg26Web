import { Center, VStack, Text } from "@chakra-ui/react";
import AppButton from "../util/AppButton";


interface Props {
    isSubmitting: boolean;
    handleSubmit: () => void;
    canSubmit: boolean;
}

const SurveyFormFooter = ({
    isSubmitting,
    handleSubmit,
    canSubmit,
}: Props) => {
    if (isSubmitting) {
        return (
            <Center
                bg={"palette.room"}
                color={"palette.life"}
                px={"16px"}
                borderRadius={50}
                height={"40px"}
            >
                <Text
                    textStyle="orion"
                    fontWeight={"medium"}
                >
                    submitting...
                </Text>
            </Center>
        );
    }

    return (
        <AppButton
            onClick={handleSubmit}
            isDisabled={!canSubmit}
        >
            submit
        </AppButton>
    );
}

export default SurveyFormFooter;