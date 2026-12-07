<script setup lang="ts">
import { ToggleGroupBase, ToggleGroupItem } from "@ark-preset/vue";
import { useToggleGroup } from "@ark-ui/vue/toggle-group";

const alignments = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

const toggleGroup = useToggleGroup({ defaultValue: ["left"] });
</script>

<template>
  <div>
    <p class="text-sm text-muted-foreground">Selected: {{ toggleGroup.value.join(", ") }}</p>
    <ToggleGroupBase.RootProvider :value="toggleGroup">
      <ToggleGroupItem
        v-for="alignment in alignments"
        :key="alignment.value"
        :value="alignment.value"
      >
        {{ alignment.label }}
      </ToggleGroupItem>
    </ToggleGroupBase.RootProvider>
  </div>
</template>
