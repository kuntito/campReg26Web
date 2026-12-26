import { StackProps, VStack, Box } from "@chakra-ui/react";
import { Fragment } from "react/jsx-runtime";

interface Props extends StackProps {
    items: React.ReactNode[];
    dividerColor?: string;
}

/**
 * stacks items vertically, separated by a thin horizontal line.
 *
 * empty items (null, false, undefined) are skipped,
 * so a hidden item doesn't leave two dividers back to back.
 */
const DividerJoin = ({
    items,
    dividerColor = "palette.skylar",
    ...stackProps
}: Props) => {
    const visibleItems = items.filter(
        item => item != null && item !== false
    );

    return (
        <VStack
            w={"full"}
            {...stackProps}
        >
            {visibleItems.map((item, idx) => (
                <Fragment key={idx}>
                    {idx > 0 && (
                        <Box
                            w={"full"}
                            h={"1px"}
                            bgColor={dividerColor}
                        />
                    )}
                    {item}
                </Fragment>
            ))}
        </VStack>
    )
}

export default DividerJoin