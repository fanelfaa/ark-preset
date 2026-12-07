import {
  PopoverRoot,
  PopoverRootProvider,
  PopoverAnchor,
  PopoverArrowTip,
  PopoverContext,
} from "@ark-ui/vue/popover";
import PopoverTrigger from "./popover-trigger.base.vue";
import PopoverContent from "./popover-content.base.vue";
import PopoverTitle from "./popover-title.base.vue";
import PopoverDescription from "./popover-description.base.vue";
import PopoverCloseTrigger from "./popover-close-trigger.base.vue";
import PopoverArrow from "./popover-arrow.base.vue";
import PopoverIndicator from "./popover-indicator.base.vue";
import PopoverPositioner from "./popover-positioner.base.vue";

export const PopoverBase = {
  Root: PopoverRoot,
  RootProvider: PopoverRootProvider,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  CloseTrigger: PopoverCloseTrigger,
  Arrow: PopoverArrow,
  Indicator: PopoverIndicator,
  Positioner: PopoverPositioner,
  Anchor: PopoverAnchor,
  ArrowTip: PopoverArrowTip,
  Context: PopoverContext,
};
