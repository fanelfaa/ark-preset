import { Drawer } from "@ark-ui/svelte/drawer";
import DrawerTrigger from "./drawer-trigger.base.svelte";
import DrawerBackdrop from "./drawer-backdrop.base.svelte";
import DrawerPositioner from "./drawer-positioner.base.svelte";
import DrawerContent from "./drawer-content.base.svelte";
import DrawerCloseTrigger from "./drawer-close-trigger.base.svelte";
import DrawerTitle from "./drawer-title.base.svelte";
import DrawerDescription from "./drawer-description.base.svelte";
import DrawerGrabber from "./drawer-grabber.base.svelte";
import DrawerGrabberIndicator from "./drawer-grabber-indicator.base.svelte";

export const DrawerBase = {
  Root: Drawer.Root,
  RootProvider: Drawer.RootProvider,
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Positioner: DrawerPositioner,
  Content: DrawerContent,
  CloseTrigger: DrawerCloseTrigger,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Grabber: DrawerGrabber,
  GrabberIndicator: DrawerGrabberIndicator,
  Context: Drawer.Context,
  Indent: Drawer.Indent,
  IndentBackground: Drawer.IndentBackground,
  SwipeArea: Drawer.SwipeArea,
};
