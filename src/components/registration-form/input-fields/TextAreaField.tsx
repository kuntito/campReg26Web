import { Text, Textarea, VStack } from "@chakra-ui/react";
import { useState } from "react";

interface Props {
    label: string;
    value: string;
    placeholder?: string;
    onValueChange: (value: string) => void;
}

const TextAreaField = ({
    label,
    value,
    placeholder,
    onValueChange,
}: Props) => {
    const [isFocused, setFocused] = useState(false);

    return (
        <VStack
            gap={"4px"}
            alignItems={"start"}
            w={"100%"}
        >
            <Text
                textStyle={"orion"}
                fontWeight={isFocused ? "medium" : "normal"}
                color={"palette.room"}
            >
                {label}
            </Text>
            <Textarea
                value={value}
                onChange={(e) => onValueChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                rows={3}
                resize={"none"}
                bg={"palette.telli"}
                placeholder={placeholder}
            />
        </VStack>
    );
}

export default TextAreaField;