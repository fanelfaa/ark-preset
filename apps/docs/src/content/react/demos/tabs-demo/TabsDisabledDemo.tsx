/** @jsxImportSource react */
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@ark-preset/react";

const tabs = [
  { value: "active", label: "Active", content: "This tab is enabled and functional." },
  { value: "settings", label: "Settings", content: "Configure your preferences here." },
  {
    value: "disabled",
    label: "Disabled",
    content: "This content is not accessible.",
    disabled: true,
  },
];

export default function TabsDisabledDemo() {
  return (
    <div>
      <Tabs defaultValue="active">
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} disabled={tab.disabled}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        {tabs.map((tab) => (
          <TabsContent key={tab.value} value={tab.value}>
            <div className="text-sm text-foreground">{tab.content}</div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
