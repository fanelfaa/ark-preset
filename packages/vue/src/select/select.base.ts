import {
  SelectHiddenSelect,
  SelectItemGroup,
  SelectItemGroupLabel,
  SelectList,
} from "@ark-ui/vue/select";
import SelectRoot from "./select-root.base.vue";
import SelectRootProvider from "./select-root-provider.base.vue";
import SelectLabel from "./select-label.base.vue";
import SelectTrigger from "./select-trigger.base.vue";
import SelectValueText from "./select-value-text.base.vue";
import SelectPositioner from "./select-positioner.base.vue";
import SelectItem from "./select-item.base.vue";
import SelectItemText from "./select-item-text.base.vue";
import SelectItemIndicator from "./select-item-indicator.base.vue";
import SelectControl from "./select-control.base.vue";
import SelectIndicator from "./select-indicator.base.vue";
import SelectContent from "./select-content.base.vue";
import SelectClearTrigger from "./select-clear-trigger.base.vue";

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
  HiddenSelect: SelectHiddenSelect,
  ItemGroup: SelectItemGroup,
  ItemGroupLabel: SelectItemGroupLabel,
  List: SelectList,
};
