import { SwitchBase } from "./switch.base";

const SwitchLabel = SwitchBase.Label;

export { default as Switch } from "./switch.svelte";
export { default as SwitchRootProvider } from "./switch-root-provider.svelte";
export { SwitchLabel, SwitchBase };
export { switchVariants, type SwitchVariants } from "@ark-preset/core";
