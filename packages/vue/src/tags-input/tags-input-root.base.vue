<script setup lang="ts">
import { provide, toRef } from "vue";
import { TagsInputRoot as ArkTagsInputRoot } from "@ark-ui/vue/tags-input";
import type { ClassValue } from "tailwind-variants";
import { tagsInputVariants } from "@ark-preset/core";
import { tagsInputDisabledKey } from "./tags-input-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  disabled: { type: Boolean, default: undefined },
});

provide(tagsInputDisabledKey, toRef(props, "disabled"));

const styles = tagsInputVariants();
</script>

<template>
  <ArkTagsInputRoot
    :disabled="disabled"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkTagsInputRoot>
</template>
