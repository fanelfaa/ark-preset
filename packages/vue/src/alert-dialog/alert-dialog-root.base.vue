<script setup lang="ts">
import { DialogRoot as ArkDialogRoot } from "@ark-ui/vue/dialog";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <ArkDialogRoot role="alertdialog" v-bind="$attrs">
    <slot />
  </ArkDialogRoot>
</template>
