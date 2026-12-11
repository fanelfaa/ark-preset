import { Tooltip } from "@ark-ui/svelte/tooltip";
import TooltipTrigger from "./tooltip-trigger.base.svelte";
import TooltipPositioner from "./tooltip-positioner.base.svelte";
import TooltipContent from "./tooltip-content.base.svelte";
import TooltipArrow from "./tooltip-arrow.base.svelte";
import TooltipArrowTip from "./tooltip-arrow-tip.base.svelte";

export const TooltipBase = {
  Root: Tooltip.Root,
  RootProvider: Tooltip.RootProvider,
  Trigger: TooltipTrigger,
  Positioner: TooltipPositioner,
  Content: TooltipContent,
  Arrow: TooltipArrow,
  ArrowTip: TooltipArrowTip,
};
