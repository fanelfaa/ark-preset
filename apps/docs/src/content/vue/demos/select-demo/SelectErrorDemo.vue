<script setup lang="ts">
import { createListCollection } from "@ark-ui/vue/select";
import { SelectBase, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/vue";

const items = createListCollection({
  items: [
    { label: "Vue", value: "vue" },
    { label: "React", value: "react" },
  ],
});
</script>

<template>
  <SelectBase.Root :collection="items" error>
    <SelectLabel>Framework</SelectLabel>
    <SelectTrigger placeholder="Select..." />
    <SelectContent>
      <SelectItem v-for="item in items.items" :key="item.value" :item="item">
        {{ item.label }}
      </SelectItem>
    </SelectContent>
  </SelectBase.Root>
</template>
