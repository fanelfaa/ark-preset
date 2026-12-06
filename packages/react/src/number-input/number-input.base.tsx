"use client";

import { NumberInput as ArkNumberInput } from "@ark-ui/react/number-input";
import type { ComponentProps } from "react";
import { numberInputVariants, labelVariants } from "@ark-preset/core";

const styles = numberInputVariants();

function NumberInputRoot({ className, ...props }: ArkNumberInput.RootProps) {
  return <ArkNumberInput.Root className={styles.root({ className })} {...props} />;
}

function NumberInputLabel({ className, ...props }: ArkNumberInput.LabelProps) {
  return <ArkNumberInput.Label className={labelVariants({ className })} {...props} />;
}

function NumberInputControl({ className, ...props }: ArkNumberInput.ControlProps) {
  return <ArkNumberInput.Control className={styles.control({ className })} {...props} />;
}

function NumberInputInput({ className, ...props }: ArkNumberInput.InputProps) {
  return <ArkNumberInput.Input className={styles.input({ className })} {...props} />;
}

function NumberInputIncrementTrigger({
  className,
  ...props
}: ArkNumberInput.IncrementTriggerProps) {
  return (
    <ArkNumberInput.IncrementTrigger
      className={styles.incrementTrigger({ className })}
      {...props}
    />
  );
}

function NumberInputDecrementTrigger({
  className,
  ...props
}: ArkNumberInput.DecrementTriggerProps) {
  return (
    <ArkNumberInput.DecrementTrigger
      className={styles.decrementTrigger({ className })}
      {...props}
    />
  );
}

function NumberInputScrubber({ className, ...props }: ArkNumberInput.ScrubberProps) {
  return <ArkNumberInput.Scrubber className={styles.scrubber({ className })} {...props} />;
}

function NumberInputValueText({ className, ...props }: ArkNumberInput.ValueTextProps) {
  return <ArkNumberInput.ValueText className={styles.valueText({ className })} {...props} />;
}

const NumberInputRootProvider = ArkNumberInput.RootProvider;

function NumberInputTriggerGroup({ className, ...props }: ComponentProps<"div">) {
  return <div className={styles.triggerGroup({ className })} {...props} />;
}

export const NumberInput = {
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
