<script setup lang="ts">
import { ProgressBase } from "./progress.base";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <ProgressBase.Track v-bind="$attrs">
    <ProgressBase.Range />
    <slot />
  </ProgressBase.Track>
</template>
