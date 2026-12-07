import { SelectBase } from "./select.base";

const SelectLabel = SelectBase.Label;
const SelectRootProvider = SelectBase.RootProvider;

export { default as Select } from "./select.vue";
export { default as SelectTrigger } from "./select-trigger.vue";
export { default as SelectContent } from "./select-content.vue";
export { default as SelectItem } from "./select-item.vue";
export { SelectLabel, SelectRootProvider, SelectBase };
export { selectVariants, type SelectVariants } from "@ark-preset/core";
