<script setup lang="ts">
import { Progress, ProgressLabel, ProgressTrack, ProgressValueText } from "@ark-preset/vue";
</script>

<template>
  <Progress :model-value="65" class="space-y-2">
    <ProgressLabel>Loading</ProgressLabel>
    <ProgressTrack />
    <ProgressValueText />
  </Progress>
</template>
