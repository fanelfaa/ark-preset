<script setup lang="ts">
import { ProgressTrack as ArkProgressTrack, type ProgressTrackProps } from "@ark-ui/vue/progress";
import type { ClassValue } from "tailwind-variants";
import { progressVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ProgressTrackProps {}
defineProps<Props>();

const styles = progressVariants();
</script>

<template>
  <ArkProgressTrack
    v-bind="{ ...$attrs, class: styles.track({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkProgressTrack>
</template>
