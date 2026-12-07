<script setup lang="ts">
import {
  TagsInputInput as ArkTagsInputInput,
  type TagsInputInputProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TagsInputInputProps {}
defineProps<Props>();

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputInput
    v-bind="{ ...$attrs, class: styles.input({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputInput>
</template>
