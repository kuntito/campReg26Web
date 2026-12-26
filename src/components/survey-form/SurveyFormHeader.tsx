import { Box, HStack, Image, Text } from "@chakra-ui/react";

const SurveyFormHeader = () => {
    return (
        <HStack
            w={"100%"}
            bg={"palette.room"}
            h={"48px"}
            px={"16px"}
            gap={"16px"}
            py={"10px"}
        >
            <Image
                src='/logo_w_border.png'
                boxSize={"24px"}
            />
            <HStack
                flex={1}
                justifyContent={"center"}
            >
                <Text
                    color={"palette.life"}
                    textStyle={"blaze"}
                >
                    Reflect on 2026
                </Text>
            </HStack>
            <Box w={"20px"} />
        </HStack>
    );
}

export default SurveyFormHeader;