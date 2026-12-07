<script setup lang="ts">
import { ListboxBase } from "./listbox.base";

defineOptions({ inheritAttrs: false });

defineProps<{ item: unknown }>();
</script>

<template>
  <ListboxBase.Item :item="item" v-bind="$attrs">
    <ListboxBase.ItemText><slot /></ListboxBase.ItemText>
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
</template>
