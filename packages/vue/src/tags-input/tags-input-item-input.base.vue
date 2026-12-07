<script setup lang="ts">
import {
  TagsInputItemInput as ArkTagsInputItemInput,
  type TagsInputItemInputProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TagsInputItemInputProps {}
defineProps<Props>();

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputItemInput
    v-bind="{ ...$attrs, class: styles.itemInput({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputItemInput>
</template>
