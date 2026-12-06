/** @jsxImportSource react */
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/react";

export default function HoverCardPositioningDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground mb-2">Positioned to the right</p>
      <HoverCard positioning={{ placement: "right" }}>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardContent>
          <div className="text-sm">Positioned to the right</div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
