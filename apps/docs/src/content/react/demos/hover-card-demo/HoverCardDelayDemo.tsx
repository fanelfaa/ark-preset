/** @jsxImportSource react */
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/react";

export default function HoverCardDelayDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground mb-2">Custom delay (200ms open, 100ms close)</p>
      <HoverCard openDelay={200} closeDelay={100}>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardContent>
          <div className="text-sm">Custom delay hover card</div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
