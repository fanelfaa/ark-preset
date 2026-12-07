<script setup lang="ts">
import { createListCollection, useListbox } from "@ark-ui/vue/listbox";
import { ListboxBase } from "@ark-preset/vue";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
  ],
});

const listbox = useListbox({ collection: frameworks });
</script>

<template>
  <ListboxBase.RootProvider :value="listbox">
    <ListboxBase.Content>
      <ListboxBase.Item v-for="item in frameworks.items" :key="item.value" :item="item">
        <ListboxBase.ItemText>{{ item.label }}</ListboxBase.ItemText>
        <ListboxBase.ItemIndicator>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </ListboxBase.ItemIndicator>
      </ListboxBase.Item>
    </ListboxBase.Content>
  </ListboxBase.RootProvider>
</template>
