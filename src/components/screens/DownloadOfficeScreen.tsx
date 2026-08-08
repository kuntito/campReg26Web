import { Button, Center, Text, VStack } from "@chakra-ui/react"
import { envConfig } from "../../config/envConfig"

const DownloadOfficeScreen = () => {
    console.log(`link: ${envConfig.VITE_OFFICE_LINK}`);
    
    return (
        <Center>
            <VStack>
                <Text
                    textStyle={"orion"}
                >
                    office 2016
                </Text>
                <Button
                    colorScheme={"blue"}
                    onClick={() => window.open(envConfig.VITE_OFFICE_LINK, "_blank")}
                >
                    download
                </Button>
            </VStack>
        </Center>
    )
}

export default DownloadOfficeScreen