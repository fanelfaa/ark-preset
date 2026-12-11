import { Combobox } from "@ark-ui/svelte/combobox";
import ComboboxRoot from "./combobox-root.base.svelte";
import ComboboxRootProvider from "./combobox-root-provider.base.svelte";
import ComboboxLabel from "./combobox-label.base.svelte";
import ComboboxInput from "./combobox-input.base.svelte";
import ComboboxTrigger from "./combobox-trigger.base.svelte";
import ComboboxPositioner from "./combobox-positioner.base.svelte";
import ComboboxList from "./combobox-list.base.svelte";
import ComboboxItem from "./combobox-item.base.svelte";
import ComboboxItemText from "./combobox-item-text.base.svelte";
import ComboboxItemIndicator from "./combobox-item-indicator.base.svelte";
import ComboboxEmpty from "./combobox-empty.base.svelte";
import ComboboxControl from "./combobox-control.base.svelte";
import ComboboxClearTrigger from "./combobox-clear-trigger.base.svelte";
import ComboboxContent from "./combobox-content.base.svelte";

export const ComboboxBase = {
  Root: ComboboxRoot,
  RootProvider: ComboboxRootProvider,
  Label: ComboboxLabel,
  Input: ComboboxInput,
  Trigger: ComboboxTrigger,
  Positioner: ComboboxPositioner,
  List: ComboboxList,
  Item: ComboboxItem,
  ItemText: ComboboxItemText,
  ItemIndicator: ComboboxItemIndicator,
  Empty: ComboboxEmpty,
  Control: ComboboxControl,
  ClearTrigger: ComboboxClearTrigger,
  Content: ComboboxContent,
  ItemGroup: Combobox.ItemGroup,
  ItemGroupLabel: Combobox.ItemGroupLabel,
};
