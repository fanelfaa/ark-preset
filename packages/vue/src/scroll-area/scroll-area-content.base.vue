<script setup lang="ts">
import {
  ScrollAreaContent as ArkScrollAreaContent,
  type ScrollAreaContentProps,
} from "@ark-ui/vue/scroll-area";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ ScrollAreaContentProps {}
defineProps<Props>();
</script>

<template>
  <ArkScrollAreaContent v-bind="$attrs">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkScrollAreaContent>
</template>
