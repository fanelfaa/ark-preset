"use client";

import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import { checkboxVariants, labelVariants } from "@ark-preset/core";

const styles = checkboxVariants();

function CheckboxRoot({ className, ...props }: ArkCheckbox.RootProps) {
  return <ArkCheckbox.Root className={styles.root({ className })} {...props} />;
}

function CheckboxRootProvider({ className, ...props }: ArkCheckbox.RootProviderProps) {
  return <ArkCheckbox.RootProvider className={styles.root({ className })} {...props} />;
}

function CheckboxControl({ className, ...props }: ArkCheckbox.ControlProps) {
  return <ArkCheckbox.Control className={styles.control({ className })} {...props} />;
}

function CheckboxLabel({ className, ...props }: ArkCheckbox.LabelProps) {
  return <ArkCheckbox.Label className={labelVariants({ className })} {...props} />;
}

function CheckboxIndicator({ className, ...props }: ArkCheckbox.IndicatorProps) {
  return <ArkCheckbox.Indicator className={styles.indicator({ className })} {...props} />;
}

export const Checkbox = {
  Root: CheckboxRoot,
  RootProvider: CheckboxRootProvider,
  Control: CheckboxControl,
  Label: CheckboxLabel,
  Indicator: CheckboxIndicator,
  HiddenInput: ArkCheckbox.HiddenInput,
  Group: ArkCheckbox.Group,
  GroupProvider: ArkCheckbox.GroupProvider,
};
