"use client";

import type { Popover as ArkPopover } from "@ark-ui/react/popover";
import { Portal } from "@ark-ui/react/portal";
import { popoverVariants, type PopoverVariants } from "@ark-preset/core";
import { Popover as PopoverBase } from "./popover.base";

function PopoverCloseTrigger({ className, ...props }: ArkPopover.CloseTriggerProps) {
  return (
    <PopoverBase.CloseTrigger aria-label="Close" className={className} {...props}>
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
    </PopoverBase.CloseTrigger>
  );
}

export function PopoverContent({ className, children, ...props }: ArkPopover.ContentProps) {
  return (
    <Portal>
      <PopoverBase.Positioner>
        <PopoverBase.Content className={className} {...props}>
          <PopoverBase.Arrow />
          {children}
          <PopoverCloseTrigger />
        </PopoverBase.Content>
      </PopoverBase.Positioner>
    </Portal>
  );
}

const Popover = PopoverBase.Root;
const PopoverTrigger = PopoverBase.Trigger;
const PopoverTitle = PopoverBase.Title;
const PopoverDescription = PopoverBase.Description;

export { Popover, PopoverTrigger, PopoverTitle, PopoverDescription, PopoverBase };

export { popoverVariants, type PopoverVariants };
