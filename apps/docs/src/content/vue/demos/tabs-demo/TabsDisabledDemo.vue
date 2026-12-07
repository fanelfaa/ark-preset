<script setup lang="ts">
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@ark-preset/vue";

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
</script>

<template>
  <div>
    <Tabs default-value="active">
      <TabsList>
        <TabsTrigger
          v-for="tab in tabs"
          :key="tab.value"
          :value="tab.value"
          :disabled="tab.disabled"
        >
          {{ tab.label }}
        </TabsTrigger>
      </TabsList>
      <TabsContent v-for="tab in tabs" :key="tab.value" :value="tab.value">
        <div class="text-sm text-foreground">{{ tab.content }}</div>
      </TabsContent>
    </Tabs>
  </div>
</template>
