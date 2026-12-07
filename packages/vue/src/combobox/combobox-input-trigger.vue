<script setup lang="ts">
import { ComboboxBase } from "./combobox.base";

defineOptions({ inheritAttrs: false });

defineProps({
  clearable: { type: Boolean, default: false },
});
</script>

<template>
  <ComboboxBase.Control :class="$attrs.class">
    <ComboboxBase.Input v-bind="{ ...$attrs, class: undefined }" />
    <ComboboxBase.ClearTrigger v-if="clearable">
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
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    </ComboboxBase.ClearTrigger>
    <ComboboxBase.Trigger>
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
        <path d="m6 9 6 6 6-6" />
      </svg>
    </ComboboxBase.Trigger>
  </ComboboxBase.Control>
</template>
