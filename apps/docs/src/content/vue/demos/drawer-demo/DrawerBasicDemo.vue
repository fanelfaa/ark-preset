<script setup lang="ts">
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
} from "@ark-preset/vue";
</script>

<template>
  <div>
    <Drawer swipe-direction="start">
      <DrawerTrigger>Open Drawer</DrawerTrigger>
      <DrawerContent>
        <DrawerTitle>Title</DrawerTitle>
        <DrawerDescription>Description text</DrawerDescription>
      </DrawerContent>
    </Drawer>
  </div>
</template>
