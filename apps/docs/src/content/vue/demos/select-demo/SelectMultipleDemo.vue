<script setup lang="ts">
import { createListCollection } from "@ark-ui/vue/select";
import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/vue";

const frameworks = createListCollection({
  items: [
    { label: "Vue", value: "vue" },
    { label: "React", value: "react" },
    { label: "Solid.js", value: "solid" },
    { label: "Svelte", value: "svelte" },
  ],
});
</script>

<template>
  <Select :collection="frameworks" multiple>
    <SelectLabel>Framework</SelectLabel>
    <SelectTrigger placeholder="Select a framework" clearable />
    <SelectContent>
      <SelectItem v-for="item in frameworks.items" :key="item.value" :item="item">
        {{ item.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
