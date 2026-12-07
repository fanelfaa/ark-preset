<script setup lang="ts">
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@ark-preset/vue";
</script>

<template>
  <Collapsible>
    <CollapsibleTrigger>Click to expand</CollapsibleTrigger>
    <CollapsibleContent>
      <div class="pt-4 text-sm">Hidden content goes here.</div>
    </CollapsibleContent>
  </Collapsible>
</template>
