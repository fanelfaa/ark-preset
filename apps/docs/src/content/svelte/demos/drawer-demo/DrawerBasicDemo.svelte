<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
  } from "@ark-preset/svelte";
</script>

<div>
  <Drawer swipeDirection="start">
    <DrawerTrigger>Open Drawer</DrawerTrigger>
    <DrawerContent>
      <DrawerTitle>Title</DrawerTitle>
      <DrawerDescription>Description text</DrawerDescription>
    </DrawerContent>
  </Drawer>
</div>
