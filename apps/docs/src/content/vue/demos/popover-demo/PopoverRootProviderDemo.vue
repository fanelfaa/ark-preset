<script setup lang="ts">
import { usePopover } from "@ark-ui/vue/popover";
import {
  PopoverContent,
  PopoverTrigger,
  PopoverTitle,
  PopoverDescription,
  PopoverBase,
} from "@ark-preset/vue";

const popover = usePopover();
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">Open: {{ popover.open }}</output>

    <PopoverBase.RootProvider :value="popover">
      <PopoverTrigger>Open Popover</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Popover Title</PopoverTitle>
        <PopoverDescription>
          This popover state is managed externally via <code>usePopover</code>.
        </PopoverDescription>
      </PopoverContent>
    </PopoverBase.RootProvider>
  </div>
</template>
