import { PopoverBase } from "./popover.base";

const Popover = PopoverBase.Root;
const PopoverTrigger = PopoverBase.Trigger;
const PopoverTitle = PopoverBase.Title;
const PopoverDescription = PopoverBase.Description;

export { default as PopoverContent } from "./popover-content.svelte";
export { Popover, PopoverTrigger, PopoverTitle, PopoverDescription, PopoverBase };
export { popoverVariants, type PopoverVariants } from "@ark-preset/core";
