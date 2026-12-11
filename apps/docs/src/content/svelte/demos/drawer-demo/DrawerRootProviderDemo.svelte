<script lang="ts">
  import { useDrawer } from "@ark-ui/svelte/drawer";
  import {
    DrawerRootProvider,
    DrawerContent,
    DrawerTitle,
    DrawerDescription,
    Button,
  } from "@ark-preset/svelte";

  const id = $props.id();

  const drawer = useDrawer({ id, defaultOpen: false, swipeDirection: "start" });
</script>

<div>
  <Button onclick={() => drawer().setOpen(true)}>Open Drawer</Button>

  <DrawerRootProvider value={drawer} lazyMount unmountOnExit>
    <DrawerContent>
      <DrawerTitle>Externally Controlled Drawer</DrawerTitle>
      <DrawerDescription>This drawer is controlled via useDrawer.</DrawerDescription>
    </DrawerContent>
  </DrawerRootProvider>
</div>
