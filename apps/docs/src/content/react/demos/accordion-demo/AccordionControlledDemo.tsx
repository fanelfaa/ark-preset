/** @jsxImportSource react */
import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
} from "@ark-preset/react";

export default function AccordionControlledDemo() {
  const [value, setValue] = useState<string[]>([]);

  return (
    <Accordion value={value} onValueChange={(details) => setValue(details.value)}>
      <AccordionItem value="item-1">
        <AccordionItemTrigger>Controlled Item</AccordionItemTrigger>
        <AccordionItemContent>
          <div className="pb-4 text-sm">Current state: {value.join(", ") || "closed"}</div>
        </AccordionItemContent>
      </AccordionItem>
    </Accordion>
  );
}
