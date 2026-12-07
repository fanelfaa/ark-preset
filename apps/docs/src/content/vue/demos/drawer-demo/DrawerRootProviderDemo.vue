<script setup lang="ts">
import { useDrawer } from "@ark-ui/vue/drawer";
import {
  DrawerRootProvider,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  Button,
} from "@ark-preset/vue";

const drawer = useDrawer({ defaultOpen: false, swipeDirection: "start" });
</script>

<template>
  <div>
    <Button @click="drawer.setOpen(true)">Open Drawer</Button>

    <DrawerRootProvider :value="drawer" lazy-mount unmount-on-exit>
      <DrawerContent>
        <DrawerTitle>Externally Controlled Drawer</DrawerTitle>
        <DrawerDescription>This drawer is controlled via useDrawer.</DrawerDescription>
      </DrawerContent>
    </DrawerRootProvider>
  </div>
</template>
