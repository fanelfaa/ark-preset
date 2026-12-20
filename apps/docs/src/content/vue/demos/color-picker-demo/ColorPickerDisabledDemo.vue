<script setup lang="ts">
import { ColorPicker } from "@ark-preset/vue";
</script>

<template>
  <ColorPicker disabled label="Color" :presets="['#ff0000', '#00ff00', '#0000ff']" />
</template>
