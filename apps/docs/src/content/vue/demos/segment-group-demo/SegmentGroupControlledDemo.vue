<script setup lang="ts">
import { ref } from "vue";
import { SegmentGroup, SegmentGroupItem } from "@ark-preset/vue";

const frameworks = ["React", "Solid", "Vue"];
const value = ref<string | null>("Solid");
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-muted-foreground">Selected: {{ value }}</p>
    <SegmentGroup v-model="value">
      <SegmentGroupItem v-for="framework in frameworks" :key="framework" :value="framework">
        {{ framework }}
      </SegmentGroupItem>
    </SegmentGroup>
  </div>
</template>
