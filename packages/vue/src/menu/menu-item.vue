<script setup lang="ts">
import { MenuBase } from "./menu.base";

defineOptions({ inheritAttrs: false });

defineProps<{ value: string }>();
</script>

<template>
  <MenuBase.Item :value="value" v-bind="$attrs">
    <MenuBase.ItemText><slot /></MenuBase.ItemText>
    <MenuBase.ItemIndicator>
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
    </MenuBase.ItemIndicator>
  </MenuBase.Item>
</template>
