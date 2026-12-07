import { TooltipBase } from "./tooltip.base";

const Tooltip = TooltipBase.Root;
const TooltipTrigger = TooltipBase.Trigger;

export { default as TooltipContent } from "./tooltip-content.vue";
export { Tooltip, TooltipTrigger, TooltipBase };
export { tooltipVariants, type TooltipVariants } from "@ark-preset/core";
