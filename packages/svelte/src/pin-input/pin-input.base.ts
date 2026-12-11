import { PinInput } from "@ark-ui/svelte/pin-input";
import PinInputRoot from "./pin-input-root.base.svelte";
import PinInputRootProvider from "./pin-input-root-provider.base.svelte";
import PinInputControl from "./pin-input-control.base.svelte";
import PinInputInput from "./pin-input-input.base.svelte";
import PinInputLabel from "./pin-input-label.base.svelte";

export const PinInputBase = {
  Root: PinInputRoot,
  RootProvider: PinInputRootProvider,
  Control: PinInputControl,
  Input: PinInputInput,
  Label: PinInputLabel,
  HiddenInput: PinInput.HiddenInput,
};
