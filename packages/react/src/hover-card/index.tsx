"use client";

import type { HoverCard as ArkHoverCard } from "@ark-ui/react/hover-card";
import { HoverCard as HoverCardBase } from "./hover-card.base";

const HoverCard = HoverCardBase.Root;
const HoverCardTrigger = HoverCardBase.Trigger;

type HoverCardContentProps = ArkHoverCard.ContentProps & {
  /** When true, renders an arrow pointing to the trigger element */
  useArrow?: boolean;
};

function HoverCardContent({ useArrow, children, ...props }: HoverCardContentProps) {
  return (
    <HoverCardBase.Positioner>
      <HoverCardBase.Content {...props}>
        {useArrow && (
          <HoverCardBase.Arrow>
            <HoverCardBase.ArrowTip />
          </HoverCardBase.Arrow>
        )}
        {children}
      </HoverCardBase.Content>
    </HoverCardBase.Positioner>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent, HoverCardBase };

export { hoverCardVariants, type HoverCardVariants } from "@ark-preset/core";
