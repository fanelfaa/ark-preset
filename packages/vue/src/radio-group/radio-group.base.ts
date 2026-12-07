import { RadioGroupItemHiddenInput } from "@ark-ui/vue/radio-group";
import RadioGroupRoot from "./radio-group-root.base.vue";
import RadioGroupRootProvider from "./radio-group-root-provider.base.vue";
import RadioGroupLabel from "./radio-group-label.base.vue";
import RadioGroupItem from "./radio-group-item.base.vue";
import RadioGroupItemControl from "./radio-group-item-control.base.vue";
import RadioGroupItemText from "./radio-group-item-text.base.vue";
import RadioGroupIndicator from "./radio-group-indicator.base.vue";

export const RadioGroupBase = {
  Root: RadioGroupRoot,
  RootProvider: RadioGroupRootProvider,
  Label: RadioGroupLabel,
  Item: RadioGroupItem,
  ItemControl: RadioGroupItemControl,
  ItemText: RadioGroupItemText,
  Indicator: RadioGroupIndicator,
  ItemHiddenInput: RadioGroupItemHiddenInput,
};
