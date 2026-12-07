import {
  ListboxEmpty,
  ListboxInput,
  ListboxItemGroup,
  ListboxItemGroupLabel,
  ListboxValueText,
} from "@ark-ui/vue/listbox";
import ListboxRoot from "./listbox-root.base.vue";
import ListboxRootProvider from "./listbox-root-provider.base.vue";
import ListboxContent from "./listbox-content.base.vue";
import ListboxItem from "./listbox-item.base.vue";
import ListboxItemText from "./listbox-item-text.base.vue";
import ListboxItemIndicator from "./listbox-item-indicator.base.vue";

export const ListboxBase = {
  Root: ListboxRoot,
  RootProvider: ListboxRootProvider,
  Content: ListboxContent,
  Item: ListboxItem,
  ItemText: ListboxItemText,
  ItemIndicator: ListboxItemIndicator,
  Empty: ListboxEmpty,
  ItemGroup: ListboxItemGroup,
  ItemGroupLabel: ListboxItemGroupLabel,
  ValueText: ListboxValueText,
  Input: ListboxInput,
};
