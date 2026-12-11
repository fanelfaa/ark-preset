import { CollapsibleBase } from "./collapsible.base";

const Collapsible = CollapsibleBase.Root;
const CollapsibleTrigger = CollapsibleBase.Trigger;
const CollapsibleContent = CollapsibleBase.Content;

export { default as CollapsibleIndicator } from "./collapsible-indicator.svelte";
export { Collapsible, CollapsibleTrigger, CollapsibleContent, CollapsibleBase };
export { collapsibleVariants, type CollapsibleVariants } from "@ark-preset/core";
