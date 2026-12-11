import { CheckboxBase } from "./checkbox.base";

const CheckboxLabel = CheckboxBase.Label;

export { default as Checkbox } from "./checkbox.svelte";
export { default as CheckboxRootProvider } from "./checkbox-root-provider.svelte";
export { CheckboxLabel, CheckboxBase };
export { checkboxVariants, type CheckboxVariants } from "@ark-preset/core";
