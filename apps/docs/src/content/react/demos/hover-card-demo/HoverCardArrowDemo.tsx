/** @jsxImportSource react */
import { HoverCard, HoverCardTrigger, HoverCardBase } from "@ark-preset/react";

export default function HoverCardArrowDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground mb-2">Custom arrow size</p>
      <HoverCard>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardBase.Positioner>
          <HoverCardBase.Content>
            <HoverCardBase.Arrow className="[--arrow-size:14px]">
              <HoverCardBase.ArrowTip />
            </HoverCardBase.Arrow>
            <div className="text-sm">Custom arrow size</div>
          </HoverCardBase.Content>
        </HoverCardBase.Positioner>
      </HoverCard>
    </div>
  );
}
