import { SwitchHiddenInput } from "@ark-ui/vue/switch";
import SwitchRoot from "./switch-root.base.vue";
import SwitchRootProvider from "./switch-root-provider.base.vue";
import SwitchControl from "./switch-control.base.vue";
import SwitchThumb from "./switch-thumb.base.vue";
import SwitchLabel from "./switch-label.base.vue";

export const SwitchBase = {
  Root: SwitchRoot,
  RootProvider: SwitchRootProvider,
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Label: SwitchLabel,
  HiddenInput: SwitchHiddenInput,
};
