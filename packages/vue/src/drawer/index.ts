// Makes @zag-js/drawer nameable so declaration emit does not hit TS2742.
import type {} from "@zag-js/drawer";
import { DrawerBase } from "./drawer.base";

const Drawer = DrawerBase.Root;
const DrawerRootProvider = DrawerBase.RootProvider;
const DrawerTrigger = DrawerBase.Trigger;
const DrawerTitle = DrawerBase.Title;
const DrawerDescription = DrawerBase.Description;

export { default as DrawerContent } from "./drawer-content.vue";
export { default as DrawerGrabber } from "./drawer-grabber.vue";
export { Drawer, DrawerRootProvider, DrawerTrigger, DrawerTitle, DrawerDescription, DrawerBase };
export { drawerVariants, type DrawerVariants } from "@ark-preset/core";
