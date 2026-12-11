import { NumberInput } from "@ark-ui/svelte/number-input";
import NumberInputRoot from "./number-input-root.base.svelte";
import NumberInputLabel from "./number-input-label.base.svelte";
import NumberInputControl from "./number-input-control.base.svelte";
import NumberInputInput from "./number-input-input.base.svelte";
import NumberInputIncrementTrigger from "./number-input-increment-trigger.base.svelte";
import NumberInputDecrementTrigger from "./number-input-decrement-trigger.base.svelte";
import NumberInputScrubber from "./number-input-scrubber.base.svelte";
import NumberInputValueText from "./number-input-value-text.base.svelte";
import NumberInputTriggerGroup from "./number-input-trigger-group.base.svelte";

export const NumberInputBase = {
  Root: NumberInputRoot,
  Label: NumberInputLabel,
  Control: NumberInputControl,
  Input: NumberInputInput,
  IncrementTrigger: NumberInputIncrementTrigger,
  DecrementTrigger: NumberInputDecrementTrigger,
  Scrubber: NumberInputScrubber,
  ValueText: NumberInputValueText,
  RootProvider: NumberInput.RootProvider,
  TriggerGroup: NumberInputTriggerGroup,
};
