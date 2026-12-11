import { Toggle } from "@ark-ui/svelte/toggle";
import ToggleRoot from "./toggle-root.base.svelte";
import ToggleIndicator from "./toggle-indicator.base.svelte";

export const ToggleBase = {
  Root: ToggleRoot,
  Indicator: ToggleIndicator,
  Context: Toggle.Context,
};
