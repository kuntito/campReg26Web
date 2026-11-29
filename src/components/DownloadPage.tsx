import { Button, Center, Image, Text, VStack } from "@chakra-ui/react";
import { AndroidIcon } from "./icons/AndroidIcon";
import appLogo from "./icons/app_logo.png";

// update these with each release.
const APK_URL = "https://github.com/kuntito/algc-release/raw/master/algc-hymns2.apk";
const APP_VERSION = "1.0.0";
const APK_SIZE = "9 MB";

const DownloadPage = () => {
    return (
        <Center
            w={"100vw"}
            minH={"100vh"}
            bg={"#00003F"}
            px={"16px"}
        >
            <VStack
                textAlign={"center"}
            >
                <VStack
                    gap={"12px"}
                >
                    <Image
                        src={appLogo}
                        alt={"ALGC logo"}
                        boxSize={"96px"}
                    />
                    <Text
                        fontSize={"24px"}
                        fontWeight={"medium"}
                        color={"palette.life"}
                    >
                        ALGC Hymns
                    </Text>
                    <Text
                        fontSize={"14px"}
                        color={"palette.skylar"}
                    >
                        the church hymn book, on your phone
                    </Text>
                </VStack>

                <VStack
                    gap={"10px"}
                >
                    {/*
                        a plain link, so the browser downloads the file directly.
                        github release files are sent as downloads by default.
                    */}
                    <Button
                        as={"a"}
                        href={APK_URL}
                        leftIcon={<AndroidIcon boxSize={"24px"} />}
                        variant={"outline"}
                        borderRadius={"999px"}
                        borderColor={"palette.holy"}
                        color={"palette.life"}
                        px={"28px"}
                        _hover={{ opacity: 0.7 }}
                        _active={{ opacity: 0.4 }}
                    >
                        download for android
                    </Button>
                    <Text
                        fontSize={"12px"}
                        fontFamily={"mono"}
                        color={"palette.life"}
                    >
                        v{APP_VERSION} · {APK_SIZE}
                    </Text>
                </VStack>
            </VStack>
        </Center>
    )
}

export default DownloadPage