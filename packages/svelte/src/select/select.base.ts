import { Select } from "@ark-ui/svelte/select";
import SelectRoot from "./select-root.base.svelte";
import SelectRootProvider from "./select-root-provider.base.svelte";
import SelectLabel from "./select-label.base.svelte";
import SelectTrigger from "./select-trigger.base.svelte";
import SelectValueText from "./select-value-text.base.svelte";
import SelectPositioner from "./select-positioner.base.svelte";
import SelectItem from "./select-item.base.svelte";
import SelectItemText from "./select-item-text.base.svelte";
import SelectItemIndicator from "./select-item-indicator.base.svelte";
import SelectControl from "./select-control.base.svelte";
import SelectIndicator from "./select-indicator.base.svelte";
import SelectContent from "./select-content.base.svelte";
import SelectClearTrigger from "./select-clear-trigger.base.svelte";

export const SelectBase = {
  Root: SelectRoot,
  RootProvider: SelectRootProvider,
  Label: SelectLabel,
  Trigger: SelectTrigger,
  ValueText: SelectValueText,
  Positioner: SelectPositioner,
  Item: SelectItem,
  ItemText: SelectItemText,
  ItemIndicator: SelectItemIndicator,
  Control: SelectControl,
  Indicator: SelectIndicator,
  Content: SelectContent,
  ClearTrigger: SelectClearTrigger,
  HiddenSelect: Select.HiddenSelect,
  ItemGroup: Select.ItemGroup,
  ItemGroupLabel: Select.ItemGroupLabel,
  List: Select.List,
};
