import { DrawerBase } from "./drawer.base";

const Drawer = DrawerBase.Root;
const DrawerRootProvider = DrawerBase.RootProvider;
const DrawerTrigger = DrawerBase.Trigger;
const DrawerTitle = DrawerBase.Title;
const DrawerDescription = DrawerBase.Description;

export { default as DrawerContent } from "./drawer-content.svelte";
export { default as DrawerGrabber } from "./drawer-grabber.svelte";
export { Drawer, DrawerRootProvider, DrawerTrigger, DrawerTitle, DrawerDescription, DrawerBase };
export { drawerVariants, type DrawerVariants } from "@ark-preset/core";
