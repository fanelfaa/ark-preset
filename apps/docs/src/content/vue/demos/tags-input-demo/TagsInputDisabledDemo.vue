<script setup lang="ts">
import { TagsInput } from "@ark-preset/vue";
</script>

<template>
  <div class="space-y-6">
    <div>
      <p class="text-sm text-muted-foreground mb-2">Disabled tags input</p>
      <TagsInput :default-value="['Vue', 'Solid']" label="Frameworks" disabled />
    </div>
  </div>
</template>
