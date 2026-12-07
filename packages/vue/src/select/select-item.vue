<script setup lang="ts">
import { Text, type Slots } from "vue";
import { SelectBase } from "./select.base";

defineOptions({ inheritAttrs: false });

defineProps<{ item: unknown }>();

const isText = (slots: Slots) => (slots.default?.() ?? []).every((vnode) => vnode.type === Text);
</script>

<template>
  <SelectBase.Item :item="item" v-bind="$attrs">
    <SelectBase.ItemText v-if="isText($slots)"><slot /></SelectBase.ItemText>
    <slot v-else />
    <SelectBase.ItemIndicator>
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
    </SelectBase.ItemIndicator>
  </SelectBase.Item>
</template>
