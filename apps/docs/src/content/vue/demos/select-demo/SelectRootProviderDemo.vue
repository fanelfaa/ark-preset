<script setup lang="ts">
import { useSelect, createListCollection } from "@ark-ui/vue/select";
import {
  SelectRootProvider,
  SelectLabel,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@ark-preset/vue";

const frameworks = createListCollection({
  items: [
    { label: "Vue", value: "vue" },
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
    { label: "Svelte", value: "svelte" },
  ],
});

const select = useSelect({ collection: frameworks, defaultValue: ["vue"] });
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">Value: {{ select.value }}</output>

    <SelectRootProvider :value="select">
      <SelectLabel>Framework</SelectLabel>
      <SelectTrigger placeholder="Select a framework" />
      <SelectContent>
        <SelectItem v-for="item in frameworks.items" :key="item.value" :item="item">
          {{ item.label }}
        </SelectItem>
      </SelectContent>
    </SelectRootProvider>
  </div>
</template>
