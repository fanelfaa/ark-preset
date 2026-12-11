import { HoverCard } from "@ark-ui/svelte/hover-card";
import HoverCardTrigger from "./hover-card-trigger.base.svelte";
import HoverCardPositioner from "./hover-card-positioner.base.svelte";
import HoverCardContent from "./hover-card-content.base.svelte";
import HoverCardArrow from "./hover-card-arrow.base.svelte";
import HoverCardArrowTip from "./hover-card-arrow-tip.base.svelte";

export const HoverCardBase = {
  Root: HoverCard.Root,
  RootProvider: HoverCard.RootProvider,
  Trigger: HoverCardTrigger,
  Positioner: HoverCardPositioner,
  Content: HoverCardContent,
  Arrow: HoverCardArrow,
  ArrowTip: HoverCardArrowTip,
};
