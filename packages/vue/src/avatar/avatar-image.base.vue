<script setup lang="ts">
import { AvatarImage as ArkAvatarImage } from "@ark-ui/vue/avatar";
import type { ClassValue } from "tailwind-variants";
import { avatarVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = avatarVariants();
</script>

<template>
  <ArkAvatarImage
    v-bind="{ ...$attrs, class: styles.image({ class: $attrs.class as ClassValue }) }"
  >
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAvatarImage>
</template>
