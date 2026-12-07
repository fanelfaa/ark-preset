<script setup lang="ts">
import { inject, type PropType } from "vue";
import { ListboxItem as ArkListboxItem } from "@ark-ui/vue/listbox";
import type { ClassValue } from "tailwind-variants";
import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
import { listboxOrientationKey } from "./listbox-context";

defineOptions({ inheritAttrs: false });

defineProps({
  item: { type: null as unknown as PropType<unknown>, required: true },
  orientation: { type: String as PropType<ListboxVariants["orientation"]>, default: undefined },
});

const ctxOrientation = inject(listboxOrientationKey, undefined);
const styles = listboxVariants();
</script>

<template>
  <ArkListboxItem
    :item="item"
    v-bind="{
      ...$attrs,
      class: styles.item({
        orientation: orientation ?? ctxOrientation,
        class: $attrs.class as ClassValue,
      }),
    }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkListboxItem>
</template>
