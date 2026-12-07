<script setup lang="ts">
import { createListCollection } from "@ark-ui/vue/listbox";
import { Listbox, ListboxItem } from "@ark-preset/vue";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
  ],
});
</script>

<template>
  <div>
    <p class="text-sm text-muted-foreground mb-2">Horizontal orientation</p>
    <Listbox :collection="frameworks" orientation="horizontal">
      <ListboxItem v-for="item in frameworks.items" :key="item.value" :item="item">
        {{ item.label }}
      </ListboxItem>
    </Listbox>
  </div>
</template>
