/** @jsxImportSource react */
import { useCollapsible } from "@ark-ui/react/collapsible";
import {
  CollapsibleBase,
  CollapsibleIndicator,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@ark-preset/react";

export default function CollapsibleRootProviderDemo() {
  const collapsible = useCollapsible({ defaultOpen: true });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Open: {JSON.stringify(collapsible.open)}
      </output>

      <CollapsibleBase.RootProvider value={collapsible}>
        <CollapsibleTrigger>
          Click to expand
          <CollapsibleIndicator />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="pt-4 text-sm text-foreground">
            The collapsible state is managed externally via <code>useCollapsible</code>. The{" "}
            <code>output</code> element above reads <code>collapsible.open</code> outside the
            collapsible tree.
          </div>
        </CollapsibleContent>
      </CollapsibleBase.RootProvider>
    </div>
  );
}
