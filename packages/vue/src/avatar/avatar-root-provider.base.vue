<script setup lang="ts">
import type { PropType } from "vue";
import {
  AvatarRootProvider as ArkAvatarRootProvider,
  type AvatarRootProviderProps,
} from "@ark-ui/vue/avatar";
import type { ClassValue } from "tailwind-variants";
import { avatarVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

defineProps({
  value: {
    type: Object as PropType<AvatarRootProviderProps["value"]>,
    required: true,
  },
});

const styles = avatarVariants();
</script>

<template>
  <ArkAvatarRootProvider
    :value="value"
    v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAvatarRootProvider>
</template>
