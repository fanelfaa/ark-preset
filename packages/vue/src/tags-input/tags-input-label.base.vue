<script setup lang="ts">
import {
  TagsInputLabel as ArkTagsInputLabel,
  type TagsInputLabelProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TagsInputLabelProps {}
defineProps<Props>();

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputLabel
    v-bind="{ ...$attrs, class: styles.label({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputLabel>
</template>
