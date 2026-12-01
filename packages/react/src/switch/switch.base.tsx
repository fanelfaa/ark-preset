"use client";

import { Switch as ArkSwitch } from "@ark-ui/react/switch";
import { switchVariants, labelVariants } from "@ark-preset/core";

const styles = switchVariants();

function SwitchRoot({ className, ...props }: ArkSwitch.RootProps) {
  return <ArkSwitch.Root className={styles.root({ className })} {...props} />;
}

function SwitchRootProvider({ className, ...props }: ArkSwitch.RootProviderProps) {
  return <ArkSwitch.RootProvider className={styles.root({ className })} {...props} />;
}

function SwitchControl({ className, ...props }: ArkSwitch.ControlProps) {
  return <ArkSwitch.Control className={styles.control({ className })} {...props} />;
}

function SwitchThumb({ className, ...props }: ArkSwitch.ThumbProps) {
  return <ArkSwitch.Thumb className={styles.thumb({ className })} {...props} />;
}

function SwitchLabel({ className, ...props }: ArkSwitch.LabelProps) {
  return <ArkSwitch.Label className={labelVariants({ className })} {...props} />;
}

const SwitchHiddenInput = ArkSwitch.HiddenInput;

export const Switch = {
  Root: SwitchRoot,
  RootProvider: SwitchRootProvider,
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Label: SwitchLabel,
  HiddenInput: SwitchHiddenInput,
};
