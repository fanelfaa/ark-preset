<script setup lang="ts">
import { inject, type PropType } from "vue";
import { ListboxContent as ArkListboxContent } from "@ark-ui/vue/listbox";
import type { ClassValue } from "tailwind-variants";
import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
import { listboxOrientationKey } from "./listbox-context";

defineOptions({ inheritAttrs: false });

defineProps({
  orientation: { type: String as PropType<ListboxVariants["orientation"]>, default: undefined },
});

const ctxOrientation = inject(listboxOrientationKey, undefined);
const styles = listboxVariants();
</script>

<template>
  <ArkListboxContent
    v-bind="{
      ...$attrs,
      class: styles.content({
        orientation: orientation ?? ctxOrientation,
        class: $attrs.class as ClassValue,
      }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkListboxContent>
</template>
