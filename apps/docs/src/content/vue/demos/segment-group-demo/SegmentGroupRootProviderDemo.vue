<script setup lang="ts">
import { SegmentGroupBase } from "@ark-preset/vue";
import { useSegmentGroup } from "@ark-ui/vue/segment-group";

const frameworks = ["React", "Solid", "Vue"];

const segmentGroup = useSegmentGroup({ defaultValue: "React" });
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-muted-foreground">Selected: {{ segmentGroup.value }}</p>
    <SegmentGroupBase.RootProvider :value="segmentGroup">
      <SegmentGroupBase.Indicator />
      <SegmentGroupBase.Item v-for="framework in frameworks" :key="framework" :value="framework">
        <SegmentGroupBase.ItemText>{{ framework }}</SegmentGroupBase.ItemText>
        <SegmentGroupBase.ItemControl />
        <SegmentGroupBase.ItemHiddenInput />
      </SegmentGroupBase.Item>
    </SegmentGroupBase.RootProvider>
  </div>
</template>
