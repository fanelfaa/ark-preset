<script setup lang="ts">
import {
  TagsInputClearTrigger as ArkTagsInputClearTrigger,
  type TagsInputClearTriggerProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TagsInputClearTriggerProps {}
defineProps<Props>();

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputClearTrigger
    v-bind="{ ...$attrs, class: styles.clearTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputClearTrigger>
</template>
