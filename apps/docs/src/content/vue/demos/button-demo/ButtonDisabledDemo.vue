<script setup lang="ts">
import { Button } from "@ark-preset/vue";
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap gap-4">
      <Button disabled>Default</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="destructive" disabled>Destructive</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="ghost" disabled>Ghost</Button>
      <Button variant="link" disabled>Link</Button>
    </div>
    <div class="flex flex-wrap gap-4">
      <Button emphasis disabled>Default</Button>
      <Button emphasis variant="secondary" disabled>Secondary</Button>
      <Button emphasis variant="destructive" disabled>Destructive</Button>
    </div>
  </div>
</template>
