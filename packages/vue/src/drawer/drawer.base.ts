// Makes @zag-js/drawer nameable so declaration emit does not hit TS2742.
import type {} from "@zag-js/drawer";
import {
  DrawerRoot,
  DrawerRootProvider,
  DrawerContext,
  DrawerIndent,
  DrawerIndentBackground,
  DrawerSwipeArea,
} from "@ark-ui/vue/drawer";
import DrawerTrigger from "./drawer-trigger.base.vue";
import DrawerBackdrop from "./drawer-backdrop.base.vue";
import DrawerPositioner from "./drawer-positioner.base.vue";
import DrawerContent from "./drawer-content.base.vue";
import DrawerCloseTrigger from "./drawer-close-trigger.base.vue";
import DrawerTitle from "./drawer-title.base.vue";
import DrawerDescription from "./drawer-description.base.vue";
import DrawerGrabber from "./drawer-grabber.base.vue";
import DrawerGrabberIndicator from "./drawer-grabber-indicator.base.vue";

export const DrawerBase = {
  Root: DrawerRoot,
  RootProvider: DrawerRootProvider,
  Trigger: DrawerTrigger,
  Backdrop: DrawerBackdrop,
  Positioner: DrawerPositioner,
  Content: DrawerContent,
  CloseTrigger: DrawerCloseTrigger,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Grabber: DrawerGrabber,
  GrabberIndicator: DrawerGrabberIndicator,
  Context: DrawerContext,
  Indent: DrawerIndent,
  IndentBackground: DrawerIndentBackground,
  SwipeArea: DrawerSwipeArea,
};
