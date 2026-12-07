import { HoverCardBase } from "./hover-card.base";

const HoverCard = HoverCardBase.Root;
const HoverCardTrigger = HoverCardBase.Trigger;

export { default as HoverCardContent } from "./hover-card-content.vue";
export { HoverCard, HoverCardTrigger, HoverCardBase };
export { hoverCardVariants, type HoverCardVariants } from "@ark-preset/core";
