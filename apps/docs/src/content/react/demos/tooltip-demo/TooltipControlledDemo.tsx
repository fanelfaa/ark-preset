/** @jsxImportSource react */
import { useState } from "react";
import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/react";

export default function TooltipControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <button
        className="inline-flex items-center justify-center gap-2 rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium text-foreground ring-offset-background transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close" : "Open"} tooltip
      </button>
      <Tooltip open={open} onOpenChange={(e: { open: boolean }) => setOpen(e.open)}>
        <TooltipTrigger>Hover or click above</TooltipTrigger>
        <TooltipContent>Controlled tooltip</TooltipContent>
      </Tooltip>
    </div>
  );
}
