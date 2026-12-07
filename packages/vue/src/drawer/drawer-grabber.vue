<script setup lang="ts">
import { DrawerBase } from "./drawer.base";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <DrawerBase.Grabber v-bind="$attrs">
    <slot><DrawerBase.GrabberIndicator /></slot>
  </DrawerBase.Grabber>
</template>
