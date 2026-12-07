import { CheckboxHiddenInput, CheckboxGroup, CheckboxGroupProvider } from "@ark-ui/vue/checkbox";
import CheckboxRoot from "./checkbox-root.base.vue";
import CheckboxRootProvider from "./checkbox-root-provider.base.vue";
import CheckboxControl from "./checkbox-control.base.vue";
import CheckboxLabel from "./checkbox-label.base.vue";
import CheckboxIndicator from "./checkbox-indicator.base.vue";

export const CheckboxBase = {
  Root: CheckboxRoot,
  RootProvider: CheckboxRootProvider,
  Control: CheckboxControl,
  Label: CheckboxLabel,
  Indicator: CheckboxIndicator,
  HiddenInput: CheckboxHiddenInput,
  Group: CheckboxGroup,
  GroupProvider: CheckboxGroupProvider,
};
