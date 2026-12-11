import AccordionRoot from "./accordion-root.base.svelte";
import AccordionRootProvider from "./accordion-root-provider.base.svelte";
import AccordionItem from "./accordion-item.base.svelte";
import AccordionItemTrigger from "./accordion-item-trigger.base.svelte";
import AccordionItemContent from "./accordion-item-content.base.svelte";
import AccordionItemIndicator from "./accordion-item-indicator.base.svelte";

export const AccordionBase = {
  Root: AccordionRoot,
  RootProvider: AccordionRootProvider,
  Item: AccordionItem,
  ItemTrigger: AccordionItemTrigger,
  ItemContent: AccordionItemContent,
  ItemIndicator: AccordionItemIndicator,
};
