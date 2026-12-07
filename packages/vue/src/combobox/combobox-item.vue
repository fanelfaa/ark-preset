<script setup lang="ts">
import { ComboboxBase } from "./combobox.base";

defineOptions({ inheritAttrs: false });

defineProps<{ item: unknown }>();
</script>

<template>
  <ComboboxBase.Item :item="item" v-bind="$attrs">
    <ComboboxBase.ItemText><slot /></ComboboxBase.ItemText>
    <ComboboxBase.ItemIndicator>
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
    </ComboboxBase.ItemIndicator>
  </ComboboxBase.Item>
</template>
