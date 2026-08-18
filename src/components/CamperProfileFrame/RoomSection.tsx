import { VStack, Text } from "@chakra-ui/react"
import BlinkingText from "./ComingSoonText"

interface Props {
    genderName: string;
    roomName: string | null;
}

const RoomSection = ({
    genderName,
    roomName
}: Props) => {
    const roomPrefix = genderName.toLowerCase() === 'male' ? "male hostel, " : "female hostel, "
    return (
        <VStack
            gap={"4px"}
            w={"100%"}
            alignItems={"start"}
        >
            <Text
                color={"palette.room"}
                fontWeight={"medium"}
            >
                Room
            </Text>
            {
                roomName == null 
                    ? <BlinkingText text="about to arrive.."/>
                    : (
                        <Text
                            color={"palette.room"}
                        >
                            {roomPrefix}{roomName}
                        </Text>
                    )
            }
            
        </VStack>
    )
}

export default RoomSection