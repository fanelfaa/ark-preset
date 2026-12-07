<script setup lang="ts">
import { inject } from "vue";
import { TagsInputItem as ArkTagsInputItem } from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";
import { tagsInputDisabledKey } from "./tags-input-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  index: { type: Number, required: true },
  value: { type: String, required: true },
  disabled: { type: Boolean, default: undefined },
});

const rootDisabled = inject(tagsInputDisabledKey, undefined);
const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputItem
    :index="index"
    :value="value"
    :disabled="props.disabled ?? rootDisabled"
    v-bind="{ ...$attrs, class: styles.item({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputItem>
</template>
