<script setup lang="ts">
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/vue";

const frameworks = ["React", "Solid", "Vue"];
</script>

<template>
  <div>
    <SegmentGroup default-value="React">
      <SegmentGroupItem
        v-for="framework in frameworks"
        :key="framework"
        :value="framework"
        :disabled="framework === 'Vue'"
      >
        {{ framework }}
      </SegmentGroupItem>
    </SegmentGroup>
  </div>
</template>
