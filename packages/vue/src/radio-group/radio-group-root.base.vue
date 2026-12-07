<script setup lang="ts">
import type { PropType } from "vue";
import { RadioGroupRoot as ArkRadioGroupRoot } from "@ark-ui/vue/radio-group";
import type { ClassValue } from "tailwind-variants";
import { radioGroupVariants, type RadioGroupVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  orientation: { type: String as PropType<RadioGroupVariants["orientation"]>, default: undefined },
});

const styles = radioGroupVariants();
</script>

<template>
  <ArkRadioGroupRoot
    :orientation="orientation"
    v-bind="{
      ...$attrs,
      class: styles.root({ orientation, class: $attrs.class as ClassValue }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkRadioGroupRoot>
</template>
