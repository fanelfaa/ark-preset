import { PinInputHiddenInput } from "@ark-ui/vue/pin-input";
import PinInputRoot from "./pin-input-root.base.vue";
import PinInputRootProvider from "./pin-input-root-provider.base.vue";
import PinInputControl from "./pin-input-control.base.vue";
import PinInputInput from "./pin-input-input.base.vue";
import PinInputLabel from "./pin-input-label.base.vue";

export const PinInputBase = {
  Root: PinInputRoot,
  RootProvider: PinInputRootProvider,
  Control: PinInputControl,
  Input: PinInputInput,
  Label: PinInputLabel,
  HiddenInput: PinInputHiddenInput,
};
