import { TabsBase } from "./tabs.base";

const Tabs = TabsBase.Root;
const TabsTrigger = TabsBase.Trigger;
const TabsContent = TabsBase.Content;

export { default as TabsList } from "./tabs-list.svelte";
export { Tabs, TabsContent, TabsTrigger, TabsBase };
export { tabsVariants, type TabsVariants } from "@ark-preset/core";
