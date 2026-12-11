import { SelectBase } from "./select.base";

const SelectLabel = SelectBase.Label;
const SelectRootProvider = SelectBase.RootProvider;

export { default as Select } from "./select.svelte";
export { default as SelectTrigger } from "./select-trigger.svelte";
export { default as SelectContent } from "./select-content.svelte";
export { default as SelectItem } from "./select-item.svelte";
export { SelectLabel, SelectRootProvider, SelectBase };
export { selectVariants, type SelectVariants } from "@ark-preset/core";
