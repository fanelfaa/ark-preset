<script setup lang="ts">
import {
  TagsInputItemPreview as ArkTagsInputItemPreview,
  type TagsInputItemPreviewProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TagsInputItemPreviewProps {}
defineProps<Props>();

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputItemPreview
    v-bind="{ ...$attrs, class: styles.itemPreview({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputItemPreview>
</template>
