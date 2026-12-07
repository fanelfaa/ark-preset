import { HoverCardRoot, HoverCardRootProvider } from "@ark-ui/vue/hover-card";
import HoverCardTrigger from "./hover-card-trigger.base.vue";
import HoverCardPositioner from "./hover-card-positioner.base.vue";
import HoverCardContent from "./hover-card-content.base.vue";
import HoverCardArrow from "./hover-card-arrow.base.vue";
import HoverCardArrowTip from "./hover-card-arrow-tip.base.vue";

export const HoverCardBase = {
  Root: HoverCardRoot,
  RootProvider: HoverCardRootProvider,
  Trigger: HoverCardTrigger,
  Positioner: HoverCardPositioner,
  Content: HoverCardContent,
  Arrow: HoverCardArrow,
  ArrowTip: HoverCardArrowTip,
};
