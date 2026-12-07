<script setup lang="ts">
import { computed, ref } from "vue";
import { createListCollection } from "@ark-ui/vue/select";
import { Select, SelectLabel, SelectTrigger, SelectContent, SelectItem } from "@ark-preset/vue";

const allItems = [
  { label: "Vue", value: "vue" },
  { label: "React", value: "react" },
  { label: "Solid.js", value: "solid" },
  { label: "Svelte", value: "svelte" },
  { label: "Angular", value: "angular" },
  { label: "Ember", value: "ember" },
  { label: "Lit", value: "lit" },
  { label: "Preact", value: "preact" },
];

const query = ref("");
const collection = computed(() =>
  createListCollection({
    items: allItems.filter((item) => item.label.toLowerCase().includes(query.value.toLowerCase())),
  }),
);
</script>

<template>
  <Select :collection="collection" searchable @search="query = $event">
    <SelectLabel>Framework</SelectLabel>
    <SelectTrigger placeholder="Select a framework" />
    <SelectContent>
      <SelectItem v-for="item in collection.items" :key="item.value" :item="item">
        {{ item.label }}
      </SelectItem>
    </SelectContent>
  </Select>
</template>
