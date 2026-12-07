import { NumberInputRootProvider } from "@ark-ui/vue/number-input";
import NumberInputRoot from "./number-input-root.base.vue";
import NumberInputLabel from "./number-input-label.base.vue";
import NumberInputControl from "./number-input-control.base.vue";
import NumberInputInput from "./number-input-input.base.vue";
import NumberInputIncrementTrigger from "./number-input-increment-trigger.base.vue";
import NumberInputDecrementTrigger from "./number-input-decrement-trigger.base.vue";
import NumberInputScrubber from "./number-input-scrubber.base.vue";
import NumberInputValueText from "./number-input-value-text.base.vue";
import NumberInputTriggerGroup from "./number-input-trigger-group.base.vue";

export const NumberInputBase = {
  Root: NumberInputRoot,
  Label: NumberInputLabel,
  Control: NumberInputControl,
  Input: NumberInputInput,
  IncrementTrigger: NumberInputIncrementTrigger,
  DecrementTrigger: NumberInputDecrementTrigger,
  Scrubber: NumberInputScrubber,
  ValueText: NumberInputValueText,
  RootProvider: NumberInputRootProvider,
  TriggerGroup: NumberInputTriggerGroup,
};
