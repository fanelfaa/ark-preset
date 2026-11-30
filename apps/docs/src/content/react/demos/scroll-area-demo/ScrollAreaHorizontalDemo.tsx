/** @jsxImportSource react */
import { ScrollArea } from "@ark-preset/react";

export default function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea
      orientation="horizontal"
      className="w-80 whitespace-nowrap rounded-md border border-border"
    >
      <div className="flex w-max space-x-3 p-4">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="flex h-24 w-32 shrink-0 items-center justify-center rounded-md bg-muted text-sm font-medium"
          >
            Item {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
