<script setup lang="ts">
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
} from "@ark-preset/vue";
</script>

<template>
  <div>
    <Popover>
      <PopoverTrigger>Open Popover</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Popover Title</PopoverTitle>
        <PopoverDescription>
          This is a popover description. It can contain any content you want.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  </div>
</template>
