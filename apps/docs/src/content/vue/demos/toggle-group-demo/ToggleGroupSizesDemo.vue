<script setup lang="ts">
import { ToggleGroup, ToggleGroupItem } from "@ark-preset/vue";
</script>

<template>
  <div class="flex flex-col gap-6">
    <ToggleGroup :default-value="['sm']">
      <ToggleGroupItem size="sm" value="sm">Sm</ToggleGroupItem>
      <ToggleGroupItem size="sm" value="md">Sm</ToggleGroupItem>
      <ToggleGroupItem size="sm" value="lg">Sm</ToggleGroupItem>
    </ToggleGroup>
    <ToggleGroup :default-value="['md']">
      <ToggleGroupItem size="md" value="sm">Md</ToggleGroupItem>
      <ToggleGroupItem size="md" value="md">Md</ToggleGroupItem>
      <ToggleGroupItem size="md" value="lg">Md</ToggleGroupItem>
    </ToggleGroup>
    <ToggleGroup :default-value="['lg']">
      <ToggleGroupItem size="lg" value="sm">Lg</ToggleGroupItem>
      <ToggleGroupItem size="lg" value="md">Lg</ToggleGroupItem>
      <ToggleGroupItem size="lg" value="lg">Lg</ToggleGroupItem>
    </ToggleGroup>
  </div>
</template>
