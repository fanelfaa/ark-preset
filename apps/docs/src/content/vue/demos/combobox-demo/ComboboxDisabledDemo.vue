<script setup lang="ts">
import { computed, ref } from "vue";
import { createListCollection } from "@ark-ui/vue/combobox";
import {
  Combobox,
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
</script>

<template>
  <div>
    <Combobox
      disabled
      :collection="collection"
      @input-value-change="(e) => (query = e.inputValue)"
    >
      <ComboboxLabel>Framework</ComboboxLabel>
      <ComboboxInputTrigger placeholder="Search frameworks..." />
      <ComboboxContent>
        <ComboboxItem v-for="item in collection.items" :key="item.value" :item="item">
          {{ item.label }}
        </ComboboxItem>
      </ComboboxContent>
    </Combobox>
  </div>
</template>
