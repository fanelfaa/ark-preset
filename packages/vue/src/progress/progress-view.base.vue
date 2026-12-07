<script setup lang="ts">
import type { PropType } from "vue";
import { ProgressView as ArkProgressView, type ProgressViewProps } from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { progressVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  state: { type: String as PropType<ProgressViewProps["state"]>, required: true },
});

const styles = progressVariants();
</script>

<template>
  <ArkProgressView
    :state="state"
    v-bind="{ ...$attrs, class: styles.view({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressView>
</template>
