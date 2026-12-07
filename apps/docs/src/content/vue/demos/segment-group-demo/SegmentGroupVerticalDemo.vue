<script setup lang="ts">
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/vue";
</script>

<template>
  <SegmentGroup default-value="Svelte" orientation="vertical">
    <SegmentGroupItem value="Svelte">Svelte</SegmentGroupItem>
    <SegmentGroupItem value="Vue">Vue</SegmentGroupItem>
  </SegmentGroup>
</template>
