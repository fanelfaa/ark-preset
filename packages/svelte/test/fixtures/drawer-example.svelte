<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
  } from "../../src/drawer";
</script>

<Drawer swipeDirection="start">
  <DrawerTrigger>Open</DrawerTrigger>
  <DrawerContent>
    <DrawerTitle>Title</DrawerTitle>
    <DrawerDescription>Description</DrawerDescription>
  </DrawerContent>
</Drawer>
