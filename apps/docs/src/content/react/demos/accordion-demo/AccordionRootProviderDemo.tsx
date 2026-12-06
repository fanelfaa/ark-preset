/** @jsxImportSource react */
import { useAccordion } from "@ark-ui/react/accordion";
import {
  AccordionBase,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
} from "@ark-preset/react";

export default function AccordionRootProviderDemo() {
  const accordion = useAccordion({ multiple: true, defaultValue: ["item-1"] });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(accordion.value)}
      </output>

      <AccordionBase.RootProvider value={accordion}>
        <AccordionItem value="item-1">
          <AccordionItemTrigger>What is this demo showing?</AccordionItemTrigger>
          <AccordionItemContent>
            <div className="pb-4 text-sm text-foreground">
              The accordion state is managed externally via <code>useAccordion</code>. The{" "}
              <code>output</code> element above reads <code>accordion.value</code> outside the
              accordion tree.
            </div>
          </AccordionItemContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionItemTrigger>Why use RootProvider?</AccordionItemTrigger>
          <AccordionItemContent>
            <div className="pb-4 text-sm text-foreground">
              It gives you access to the accordion context anywhere — not just inside children of
              the root. Useful for external controls, toolbars, or custom UI.
            </div>
          </AccordionItemContent>
        </AccordionItem>
      </AccordionBase.RootProvider>
    </div>
  );
}
