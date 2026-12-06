/** @jsxImportSource react */
import {
  Collapsible,
  CollapsibleIndicator,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@ark-preset/react";

export default function CollapsibleIndicatorDemo() {
  return (
    <Collapsible>
      <CollapsibleTrigger>
        Toggle Content
        <CollapsibleIndicator />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="pt-4 text-sm">The indicator automatically rotates when expanded.</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
