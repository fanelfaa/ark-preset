<script setup lang="ts">
import { Progress, ProgressLabel, ProgressTrack } from "@ark-preset/vue";
</script>

<template>
  <Progress :model-value="null">
    <ProgressLabel>Loading...</ProgressLabel>
    <ProgressTrack />
  </Progress>
</template>
