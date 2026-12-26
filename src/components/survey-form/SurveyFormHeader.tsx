import { Center, Text } from "@chakra-ui/react";

const SurveyFormHeader = () => {
    return (
        <Center
            w={"100%"}
            bg={"palette.room"}
            h={"48px"}
        >
            <Text
                color={"palette.life"}
                textStyle={"blaze"}
            >
                ALGC — Reflect on 2026
            </Text>
        </Center>
    );
}

export default SurveyFormHeader;