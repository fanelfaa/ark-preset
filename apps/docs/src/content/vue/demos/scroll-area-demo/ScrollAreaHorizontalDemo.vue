<script setup lang="ts">
import { ScrollArea } from "@ark-preset/vue";

const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);
</script>

<template>
  <ScrollArea class="w-96 whitespace-nowrap rounded-md border" orientation="horizontal">
    <div class="flex w-max space-x-4 p-4">
      <div
        v-for="item in items"
        :key="item"
        class="flex h-20 w-24 shrink-0 items-center justify-center rounded-md border bg-muted text-sm font-medium"
      >
        {{ item }}
      </div>
    </div>
  </ScrollArea>
</template>
