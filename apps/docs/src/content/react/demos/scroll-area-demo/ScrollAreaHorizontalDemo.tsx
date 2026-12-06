/** @jsxImportSource react */
import { ScrollArea } from "@ark-preset/react";

const items = Array.from({ length: 20 }, (_, i) => `Item ${i + 1}`);

export default function ScrollAreaHorizontalDemo() {
  return (
    <ScrollArea className="w-96 whitespace-nowrap rounded-md border" orientation="horizontal">
      <div className="flex w-max space-x-4 p-4">
        {items.map((item) => (
          <div
            key={item}
            className="flex h-20 w-24 shrink-0 items-center justify-center rounded-md border bg-muted text-sm font-medium"
          >
            {item}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
