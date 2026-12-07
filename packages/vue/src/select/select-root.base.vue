<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import type { PropType } from "vue";
import { SelectRoot as ArkSelectRoot, type SelectRootProps } from "@ark-ui/vue/select";
import { selectVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  error: { type: Boolean, default: false },
  collection: {
    type: Object as PropType<SelectRootProps<any>["collection"]>,
    required: true,
  },
});
</script>

<template>
  <ArkSelectRoot
    :collection="collection"
    v-bind="{
      ...$attrs,
      class: selectVariants({ error: !!error }).root({ class: $attrs.class as ClassValue }),
    }"
  >
    <slot />
  </ArkSelectRoot>
</template>
