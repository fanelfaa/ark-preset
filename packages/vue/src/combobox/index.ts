import { ComboboxBase } from "./combobox.base";

const Combobox = ComboboxBase.Root;
const ComboboxLabel = ComboboxBase.Label;
const ComboboxRootProvider = ComboboxBase.RootProvider;

export { default as ComboboxInputTrigger } from "./combobox-input-trigger.vue";
export { default as ComboboxContent } from "./combobox-content.vue";
export { default as ComboboxItem } from "./combobox-item.vue";
export { Combobox, ComboboxLabel, ComboboxRootProvider, ComboboxBase };
export { comboboxVariants, type ComboboxVariants } from "@ark-preset/core";
