<script setup lang="ts">
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/vue";

const frameworks = ["React", "Solid", "Vue"];
</script>

<template>
  <div>
    <SegmentGroup default-value="React" variant="outline">
      <SegmentGroupItem v-for="framework in frameworks" :key="framework" :value="framework">
        {{ framework }}
      </SegmentGroupItem>
    </SegmentGroup>
  </div>
</template>
