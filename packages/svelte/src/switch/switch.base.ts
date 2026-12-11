import { Switch } from "@ark-ui/svelte/switch";
import SwitchRoot from "./switch-root.base.svelte";
import SwitchRootProvider from "./switch-root-provider.base.svelte";
import SwitchControl from "./switch-control.base.svelte";
import SwitchThumb from "./switch-thumb.base.svelte";
import SwitchLabel from "./switch-label.base.svelte";

export const SwitchBase = {
  Root: SwitchRoot,
  RootProvider: SwitchRootProvider,
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Label: SwitchLabel,
  HiddenInput: Switch.HiddenInput,
};
