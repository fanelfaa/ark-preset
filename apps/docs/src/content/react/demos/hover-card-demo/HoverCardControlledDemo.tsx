/** @jsxImportSource react */
import { useState } from "react";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@ark-preset/react";

export default function HoverCardControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground">Open: {open ? "true" : "false"}</p>
      <HoverCard open={open} onOpenChange={(e) => setOpen(e.open)}>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardContent>
          <div className="text-sm">Controlled hover card</div>
        </HoverCardContent>
      </HoverCard>
    </div>
  );
}
