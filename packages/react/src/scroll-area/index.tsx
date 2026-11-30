"use client";

import { ScrollArea as ArkScrollArea } from "@ark-ui/react/scroll-area";
import { scrollAreaVariants, type ScrollAreaVariants } from "@ark-preset/core";
import { ScrollArea as ScrollAreaBase } from "./scroll-area.base";

export type ScrollAreaProps = ArkScrollArea.RootProps & {
  orientation?: "vertical" | "horizontal" | "both";
};

function ScrollArea({ orientation = "vertical", children, className, ...props }: ScrollAreaProps) {
  return (
    <ScrollAreaBase.Root className={className} {...props}>
      <ScrollAreaBase.Viewport>
        <ScrollAreaBase.Content>{children}</ScrollAreaBase.Content>
      </ScrollAreaBase.Viewport>
      {(orientation === "vertical" || orientation === "both") && (
        <ScrollAreaBase.Scrollbar orientation="vertical">
          <ScrollAreaBase.Thumb />
        </ScrollAreaBase.Scrollbar>
      )}
      {(orientation === "horizontal" || orientation === "both") && (
        <ScrollAreaBase.Scrollbar orientation="horizontal">
          <ScrollAreaBase.Thumb />
        </ScrollAreaBase.Scrollbar>
      )}
      <ScrollAreaBase.Corner />
    </ScrollAreaBase.Root>
  );
}

export { ScrollArea, ScrollAreaBase, scrollAreaVariants, type ScrollAreaVariants };
