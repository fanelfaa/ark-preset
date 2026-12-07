<script setup lang="ts">
import { SelectBase } from "./select.base";

defineOptions({ inheritAttrs: false });

withDefaults(defineProps<{ placeholder?: string; clearable?: boolean }>(), {
  placeholder: "Select...",
  clearable: false,
});
</script>

<template>
  <SelectBase.Control :class="$attrs.class">
    <SelectBase.Trigger v-bind="{ ...$attrs, class: undefined }">
      <SelectBase.ValueText :placeholder="placeholder" />
      <SelectBase.Indicator>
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
      </SelectBase.Indicator>
    </SelectBase.Trigger>
    <SelectBase.ClearTrigger v-if="clearable" class="absolute right-13">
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
    </SelectBase.ClearTrigger>
  </SelectBase.Control>
</template>
