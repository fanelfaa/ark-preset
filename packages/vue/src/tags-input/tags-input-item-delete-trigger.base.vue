<script setup lang="ts">
import {
  TagsInputItemDeleteTrigger as ArkTagsInputItemDeleteTrigger,
  type TagsInputItemDeleteTriggerProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ TagsInputItemDeleteTriggerProps {}
defineProps<Props>();

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputItemDeleteTrigger
    v-bind="{ ...$attrs, class: styles.itemDeleteTrigger({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputItemDeleteTrigger>
</template>
