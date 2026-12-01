/** @jsxImportSource react */
import { TabsBase, TabsList, TabsTrigger, TabsContent } from "@ark-preset/react";
import { useTabs } from "@ark-ui/react/tabs";

const tabData = [
  {
    value: "overview",
    label: "Overview",
    content: "Tabs organize content into separate views where only one view is visible at a time.",
  },
  {
    value: "usage",
    label: "Usage",
    content: "Use Tabs to switch between different sections of content without navigating away.",
  },
];

export default function TabsRootProviderDemo() {
  const tabs = useTabs({ defaultValue: "overview" });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(tabs.value)}
      </output>
      <TabsBase.RootProvider value={tabs}>
        <TabsList>
          {tabData.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabData.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            {tab.content}
          </TabsContent>
        ))}
      </TabsBase.RootProvider>
    </div>
  );
}
