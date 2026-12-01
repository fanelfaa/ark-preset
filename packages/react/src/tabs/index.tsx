"use client";

import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import { tabsVariants, type TabsVariants } from "@ark-preset/core";
import { Tabs as TabsBase } from "./tabs.base";

const Tabs = TabsBase.Root;

function TabsList({ className, children, ...props }: ArkTabs.ListProps) {
  return (
    <TabsBase.List className={className} {...props}>
      <TabsBase.Indicator />
      {children}
    </TabsBase.List>
  );
}

const TabsTrigger = TabsBase.Trigger;
const TabsContent = TabsBase.Content;

export { Tabs, TabsContent, TabsTrigger, TabsBase, TabsList, tabsVariants, type TabsVariants };
