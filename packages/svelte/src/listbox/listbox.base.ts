import { Listbox } from "@ark-ui/svelte/listbox";
import ListboxRoot from "./listbox-root.base.svelte";
import ListboxRootProvider from "./listbox-root-provider.base.svelte";
import ListboxContent from "./listbox-content.base.svelte";
import ListboxItem from "./listbox-item.base.svelte";
import ListboxItemText from "./listbox-item-text.base.svelte";
import ListboxItemIndicator from "./listbox-item-indicator.base.svelte";

export const ListboxBase = {
  Root: ListboxRoot,
  RootProvider: ListboxRootProvider,
  Content: ListboxContent,
  Item: ListboxItem,
  ItemText: ListboxItemText,
  ItemIndicator: ListboxItemIndicator,
  Empty: Listbox.Empty,
  ItemGroup: Listbox.ItemGroup,
  ItemGroupLabel: Listbox.ItemGroupLabel,
  ValueText: Listbox.ValueText,
  Input: Listbox.Input,
};
