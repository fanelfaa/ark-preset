import { RadioGroup } from "@ark-ui/svelte/radio-group";
import RadioGroupRoot from "./radio-group-root.base.svelte";
import RadioGroupRootProvider from "./radio-group-root-provider.base.svelte";
import RadioGroupLabel from "./radio-group-label.base.svelte";
import RadioGroupItem from "./radio-group-item.base.svelte";
import RadioGroupItemControl from "./radio-group-item-control.base.svelte";
import RadioGroupItemText from "./radio-group-item-text.base.svelte";
import RadioGroupIndicator from "./radio-group-indicator.base.svelte";

export const RadioGroupBase = {
  Root: RadioGroupRoot,
  RootProvider: RadioGroupRootProvider,
  Label: RadioGroupLabel,
  Item: RadioGroupItem,
  ItemControl: RadioGroupItemControl,
  ItemText: RadioGroupItemText,
  Indicator: RadioGroupIndicator,
  ItemHiddenInput: RadioGroup.ItemHiddenInput,
};
