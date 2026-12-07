<script setup lang="ts">
import type { PropType } from "vue";
import { ToggleGroupItem as ArkToggleGroupItem } from "@ark-ui/vue/toggle-group";
import type { ClassValue } from "tailwind-variants";
import { toggleGroupVariants, type ToggleGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: { type: String, required: true },
  size: { type: String as PropType<ToggleGroupVariants["size"]>, default: undefined },
});

const styles = toggleGroupVariants();
</script>

<template>
  <ArkToggleGroupItem
    :value="value"
    v-bind="{ ...$attrs, class: styles.item({ size, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToggleGroupItem>
</template>
