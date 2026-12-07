<script setup lang="ts">
import type { PropType } from "vue";
import {
  TagsInputRootProvider as ArkTagsInputRootProvider,
  type TagsInputRootProviderProps,
} from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<TagsInputRootProviderProps["value"]>,
    required: true,
  },
});

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputRootProvider>
</template>
