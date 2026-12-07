<script setup lang="ts">
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/vue";
</script>

<template>
  <SegmentGroup default-value="React">
    <SegmentGroupItem value="React">React</SegmentGroupItem>
    <SegmentGroupItem value="Solid">Solid</SegmentGroupItem>
    <SegmentGroupItem value="Vue">Vue</SegmentGroupItem>
  </SegmentGroup>
</template>
