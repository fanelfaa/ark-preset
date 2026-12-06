/** @jsxImportSource react */
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@ark-preset/react";

export default function CollapsibleBasicDemo() {
  return (
    <Collapsible>
      <CollapsibleTrigger>Click to expand</CollapsibleTrigger>
      <CollapsibleContent>
        <div className="pt-4 text-sm">Hidden content goes here.</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
