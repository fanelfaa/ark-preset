/** @jsxImportSource react */
import { ScrollArea } from "@ark-preset/react";

const tags = Array.from({ length: 30 }, (_, i) => `v1.${i}.0-beta`);

export default function ScrollAreaBasicDemo() {
  return (
    <ScrollArea className="h-56 w-52 rounded-md border border-border">
      <div className="p-4">
        <h4 className="mb-3 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <div key={tag} className="border-b border-border py-2 text-sm last:border-b-0">
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
