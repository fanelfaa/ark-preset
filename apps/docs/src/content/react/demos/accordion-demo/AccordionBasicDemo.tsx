/** @jsxImportSource react */
import {
  Accordion,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
} from "@ark-preset/react";

export default function AccordionBasicDemo() {
  return (
    <Accordion defaultValue={["item-1"]}>
      <AccordionItem value="item-1">
        <AccordionItemTrigger>Section Title</AccordionItemTrigger>
        <AccordionItemContent>
          <div className="pb-4 text-sm">Content goes here.</div>
        </AccordionItemContent>
      </AccordionItem>
    </Accordion>
  );
}
