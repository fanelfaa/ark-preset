"use client";

import { PinInput as ArkPinInput } from "@ark-ui/react/pin-input";
import { pinInputVariants, labelVariants } from "@ark-preset/core";

const styles = pinInputVariants();

function Root({ className, ...props }: ArkPinInput.RootProps) {
  return <ArkPinInput.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkPinInput.RootProviderProps) {
  return <ArkPinInput.RootProvider className={styles.root({ className })} {...props} />;
}

function Control({ className, ...props }: ArkPinInput.ControlProps) {
  return <ArkPinInput.Control className={styles.control({ className })} {...props} />;
}

function Input({ className, ...props }: ArkPinInput.InputProps) {
  return <ArkPinInput.Input className={styles.input({ className })} {...props} />;
}

function Label({ className, ...props }: ArkPinInput.LabelProps) {
  return <ArkPinInput.Label className={labelVariants({ className })} {...props} />;
}

const HiddenInput = ArkPinInput.HiddenInput;

export const PinInput = { Root, RootProvider, Control, Input, Label, HiddenInput };
