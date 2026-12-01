"use client";

import type { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import { accordionVariants, type AccordionVariants } from "@ark-preset/core";
import { Accordion as AccordionBase } from "./accordion.base";

const Accordion = AccordionBase.Root;
const AccordionItem = AccordionBase.Item;

function AccordionItemTrigger({ className, children, ...props }: ArkAccordion.ItemTriggerProps) {
  return (
    <AccordionBase.ItemTrigger className={className} {...props}>
      {children}
      <AccordionBase.ItemIndicator>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </AccordionBase.ItemIndicator>
    </AccordionBase.ItemTrigger>
  );
}

const AccordionItemContent = AccordionBase.ItemContent;

export {
  Accordion,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
  AccordionBase,
  accordionVariants,
  type AccordionVariants,
};
