import { Checkbox } from "@ark-ui/svelte/checkbox";
import CheckboxRoot from "./checkbox-root.base.svelte";
import CheckboxRootProvider from "./checkbox-root-provider.base.svelte";
import CheckboxControl from "./checkbox-control.base.svelte";
import CheckboxLabel from "./checkbox-label.base.svelte";
import CheckboxIndicator from "./checkbox-indicator.base.svelte";

export const CheckboxBase = {
  Root: CheckboxRoot,
  RootProvider: CheckboxRootProvider,
  Control: CheckboxControl,
  Label: CheckboxLabel,
  Indicator: CheckboxIndicator,
  HiddenInput: Checkbox.HiddenInput,
  Group: Checkbox.Group,
  GroupProvider: Checkbox.GroupProvider,
};
