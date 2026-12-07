import { TooltipRoot, TooltipRootProvider } from "@ark-ui/vue/tooltip";
import TooltipTrigger from "./tooltip-trigger.base.vue";
import TooltipPositioner from "./tooltip-positioner.base.vue";
import TooltipContent from "./tooltip-content.base.vue";
import TooltipArrow from "./tooltip-arrow.base.vue";
import TooltipArrowTip from "./tooltip-arrow-tip.base.vue";

export const TooltipBase = {
  Root: TooltipRoot,
  RootProvider: TooltipRootProvider,
  Trigger: TooltipTrigger,
  Positioner: TooltipPositioner,
  Content: TooltipContent,
  Arrow: TooltipArrow,
  ArrowTip: TooltipArrowTip,
};
