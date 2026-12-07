<script setup lang="ts">
import { provide, toRef, type PropType } from "vue";
import { ListboxRoot as ArkListboxRoot, type ListboxRootProps } from "@ark-ui/vue/listbox";
import type { ClassValue } from "tailwind-variants";
import { listboxVariants, type ListboxVariants } from "@ark-preset/core";
import { listboxOrientationKey } from "./listbox-context";

defineOptions({ inheritAttrs: false });

const props = defineProps({
  collection: {
    type: Object as PropType<ListboxRootProps<any>["collection"]>,
    required: true,
  },
  orientation: { type: String as PropType<ListboxVariants["orientation"]>, default: undefined },
});

provide(listboxOrientationKey, toRef(props, "orientation"));

const styles = listboxVariants();
</script>

<template>
  <ArkListboxRoot
    :collection="collection"
    :orientation="orientation"
    v-bind="{ ...$attrs, class: styles.root({ orientation, class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkListboxRoot>
</template>
