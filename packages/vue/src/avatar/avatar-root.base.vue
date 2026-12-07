<script setup lang="ts">
import { AvatarRoot as ArkAvatarRoot } from "@ark-ui/vue/avatar";
import type { ClassValue } from "tailwind-variants";
import { avatarVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

const styles = avatarVariants();
</script>

<template>
  <ArkAvatarRoot v-bind="{ ...$attrs, class: styles.root({ class: $attrs.class as ClassValue }) }">
    <template v-if="$slots.default" #default><slot /></template>
  </ArkAvatarRoot>
</template>
