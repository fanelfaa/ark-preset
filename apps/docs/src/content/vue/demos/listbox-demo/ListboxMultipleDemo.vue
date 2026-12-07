<script setup lang="ts">
import { createListCollection } from "@ark-ui/vue/listbox";
import { Listbox, ListboxItem } from "@ark-preset/vue";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
    { label: "Svelte", value: "svelte" },
  ],
});
</script>

<template>
  <div>
    <p class="text-sm text-muted-foreground mb-2">Multiple selection</p>
    <Listbox :collection="frameworks" selection-mode="multiple">
      <ListboxItem v-for="item in frameworks.items" :key="item.value" :item="item">
        {{ item.label }}
      </ListboxItem>
    </Listbox>
  </div>
</template>
