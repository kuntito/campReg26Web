import { Text } from "@chakra-ui/react"

interface Props {
    text?: string
}

const BlinkingText = ({
    text = "on the way..."
}: Props) => {
    return (
        <Text
            color={"palette.skylar"}
            fontStyle={"italic"}
            textStyle={"orion"}
            animation="blink 0.7s ease-in-out infinite alternate"
            sx={{
                "@keyframes blink": {
                    "from": { opacity: 0.85 },
                    "to": { opacity: 0.2 },
                }
            }}
        >
            {text}
        </Text>
    )
}

export default BlinkingText