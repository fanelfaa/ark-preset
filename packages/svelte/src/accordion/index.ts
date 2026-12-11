import { AccordionBase } from "./accordion.base";

const Accordion = AccordionBase.Root;
const AccordionItem = AccordionBase.Item;
const AccordionItemContent = AccordionBase.ItemContent;

export { default as AccordionItemTrigger } from "./accordion-item-trigger.svelte";
export { Accordion, AccordionItem, AccordionItemContent, AccordionBase };
export { accordionVariants, type AccordionVariants } from "@ark-preset/core";
