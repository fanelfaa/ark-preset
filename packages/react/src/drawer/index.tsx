"use client";

import type { Drawer as ArkDrawer } from "@ark-ui/react/drawer";
import { Portal } from "@ark-ui/react/portal";
import { Drawer as DrawerBase } from "./drawer.base";

function DrawerContent({ className, children, ...props }: ArkDrawer.ContentProps) {
  return (
    <Portal>
      <DrawerBase.Backdrop />
      <DrawerBase.Positioner>
        <DrawerBase.Content className={className} {...props}>
          {children}
          <DrawerBase.CloseTrigger aria-label="Close">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </DrawerBase.CloseTrigger>
        </DrawerBase.Content>
      </DrawerBase.Positioner>
    </Portal>
  );
}

const Drawer = DrawerBase.Root;
const DrawerRootProvider = DrawerBase.RootProvider;
const DrawerTrigger = DrawerBase.Trigger;
const DrawerTitle = DrawerBase.Title;
const DrawerDescription = DrawerBase.Description;

function DrawerGrabber({ className, children, ...props }: ArkDrawer.GrabberProps) {
  return (
    <DrawerBase.Grabber className={className} {...props}>
      {children ?? <DrawerBase.GrabberIndicator />}
    </DrawerBase.Grabber>
  );
}

export {
  Drawer,
  DrawerRootProvider,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerGrabber,
  DrawerBase,
};

export { drawerVariants, type DrawerVariants } from "@ark-preset/core";
