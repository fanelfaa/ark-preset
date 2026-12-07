<script setup lang="ts">
import type { PropType } from "vue";
import { ToggleRoot as ArkToggleRoot } from "@ark-ui/vue/toggle";
import type { ClassValue } from "tailwind-variants";
import { toggleVariants, type ToggleVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  size: { type: String as PropType<ToggleVariants["size"]>, default: undefined },
});

const styles = toggleVariants();
</script>

<template>
  <ArkToggleRoot
    v-bind="{ ...$attrs, class: styles.root({ size, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkToggleRoot>
</template>
