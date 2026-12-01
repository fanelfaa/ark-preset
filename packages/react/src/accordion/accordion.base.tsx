"use client";

import { Accordion as ArkAccordion } from "@ark-ui/react/accordion";
import { accordionVariants } from "@ark-preset/core";

const styles = accordionVariants();

function Root({ className, ...props }: ArkAccordion.RootProps) {
  return <ArkAccordion.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkAccordion.RootProviderProps) {
  return <ArkAccordion.RootProvider className={styles.root({ className })} {...props} />;
}

function Item({ className, ...props }: ArkAccordion.ItemProps) {
  return <ArkAccordion.Item className={styles.item({ className })} {...props} />;
}

function ItemTrigger({ className, ...props }: ArkAccordion.ItemTriggerProps) {
  return <ArkAccordion.ItemTrigger className={styles.itemTrigger({ className })} {...props} />;
}

function ItemContent({ className, ...props }: ArkAccordion.ItemContentProps) {
  return <ArkAccordion.ItemContent className={styles.itemContent({ className })} {...props} />;
}

function ItemIndicator({ className, ...props }: ArkAccordion.ItemIndicatorProps) {
  return <ArkAccordion.ItemIndicator className={styles.itemIndicator({ className })} {...props} />;
}

export const Accordion = { Root, RootProvider, Item, ItemTrigger, ItemContent, ItemIndicator };
