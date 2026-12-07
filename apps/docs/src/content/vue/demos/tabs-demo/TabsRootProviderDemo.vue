<script setup lang="ts">
import { TabsBase, TabsList, TabsTrigger, TabsContent } from "@ark-preset/vue";
import { useTabs } from "@ark-ui/vue/tabs";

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

const tabs = useTabs({ defaultValue: "overview" });
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">
      Value: {{ JSON.stringify(tabs.value) }}
    </output>
    <TabsBase.RootProvider :value="tabs">
      <TabsList>
        <TabsTrigger v-for="tab in tabData" :key="tab.value" :value="tab.value">
          {{ tab.label }}
        </TabsTrigger>
      </TabsList>
      <TabsContent v-for="tab in tabData" :key="tab.value" :value="tab.value">
        {{ tab.content }}
      </TabsContent>
    </TabsBase.RootProvider>
  </div>
</template>
