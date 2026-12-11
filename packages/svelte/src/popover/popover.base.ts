import { Popover } from "@ark-ui/svelte/popover";
import PopoverTrigger from "./popover-trigger.base.svelte";
import PopoverContent from "./popover-content.base.svelte";
import PopoverTitle from "./popover-title.base.svelte";
import PopoverDescription from "./popover-description.base.svelte";
import PopoverCloseTrigger from "./popover-close-trigger.base.svelte";
import PopoverArrow from "./popover-arrow.base.svelte";
import PopoverIndicator from "./popover-indicator.base.svelte";
import PopoverPositioner from "./popover-positioner.base.svelte";

export const PopoverBase = {
  Root: Popover.Root,
  RootProvider: Popover.RootProvider,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  CloseTrigger: PopoverCloseTrigger,
  Arrow: PopoverArrow,
  Indicator: PopoverIndicator,
  Positioner: PopoverPositioner,
  Anchor: Popover.Anchor,
  ArrowTip: Popover.ArrowTip,
  Context: Popover.Context,
};
