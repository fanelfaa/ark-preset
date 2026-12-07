<script setup lang="ts">
import { computed, type PropType } from "vue";
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { typographyVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  level: { type: Number as PropType<1 | 2 | 3 | 4 | 5 | 6>, default: 1 },
});

const styles = typographyVariants();
const tag = computed(() => `h${props.level}` as const);
</script>

<template>
  <component
    :is="ark[tag]"
    v-bind="{ ...$attrs, class: styles[tag]({ class: $attrs.class as ClassValue }) }"
  >
    <slot />
  </component>
</template>
