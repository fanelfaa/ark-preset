<script setup lang="ts">
import { computed, ref } from "vue";
import { createListCollection, useCombobox } from "@ark-ui/vue/combobox";
import {
  ComboboxRootProvider,
  ComboboxLabel,
  ComboboxInputTrigger,
  ComboboxContent,
  ComboboxItem,
} from "@ark-preset/vue";

const allItems = [
  { label: "React", value: "react" },
  { label: "Solid.js", value: "solid" },
  { label: "Vue", value: "vue" },
  { label: "Svelte", value: "svelte" },
];

const query = ref("");
const collection = computed(() =>
  createListCollection({
    items: allItems.filter((item) => item.label.toLowerCase().includes(query.value.toLowerCase())),
  }),
);

const combobox = useCombobox(() => ({
  collection: collection.value,
  defaultValue: ["solid"],
  onInputValueChange: (e) => {
    query.value = e.inputValue;
  },
}));
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">
      Value: {{ JSON.stringify(combobox.value) }}
    </output>

    <ComboboxRootProvider :value="combobox">
      <ComboboxLabel>Framework</ComboboxLabel>
      <ComboboxInputTrigger placeholder="Search frameworks..." />
      <ComboboxContent>
        <ComboboxItem v-for="item in collection.items" :key="item.value" :item="item">
          {{ item.label }}
        </ComboboxItem>
      </ComboboxContent>
    </ComboboxRootProvider>
  </div>
</template>
