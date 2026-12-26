import { Tabs, TabList, Tab, TabPanels, TabPanel } from "@chakra-ui/react";

type AppTab<T> = {
    key: T,
    label: string;
}

interface Props<T extends string> {
    tabs: AppTab<T>[];
    selectedTab: T;
    onSelectTab: (tab: T) => void;
    children: (tab: T) => React.ReactNode;
}

const AppTabsAndContent = <T extends string>({
    tabs,
    selectedTab,
    onSelectTab,
    children,
}: Props<T>) => {
    return (
        <Tabs
            index={tabs.findIndex(t => t.key === selectedTab)}
            onChange={(idx) => onSelectTab(tabs[idx].key)}
            display={"flex"}
            flexDirection={"column"}
            h={"100%"}
            w={"100%"}
            overflow={"hidden"}
        >
            <TabList
                justifyContent="center"
                w="fit-content"
                mx="auto"
            >
                {tabs.map(t => (
                    <Tab
                        key={t.key}
                        color={"palette.roomAlpha"}
                        _selected={{
                            color: "palette.room",
                            borderBottomColor: "palette.room",
                        }}
                    >
                        {t.label}
                    </Tab>
                ))}
            </TabList>
            <TabPanels
                flex={1}
                h={"100%"}
                w={"100%"}
                overflow={"hidden"}
            >
                {tabs.map(t => (
                    <TabPanel
                        key={t.key}
                        h={"full"}
                    >
                        {children(t.key)}
                    </TabPanel>
                ))}
            </TabPanels>
        </Tabs>
    )
}

export default AppTabsAndContent