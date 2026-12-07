<script setup lang="ts">
import { AvatarFallback as ArkAvatarFallback } from "@ark-ui/vue/avatar";
import type { ClassValue } from "tailwind-variants";
import { avatarVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = avatarVariants();
</script>

<template>
  <ArkAvatarFallback
    v-bind="{ ...$attrs, class: styles.fallback({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAvatarFallback>
</template>
