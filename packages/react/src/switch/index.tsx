"use client";

import { Switch as ArkSwitch } from "@ark-ui/react/switch";
import { switchVariants, type SwitchVariants } from "@ark-preset/core";
import { Switch as SwitchBase } from "./switch.base";

function SwitchControl() {
  return (
    <>
      <SwitchBase.Control>
        <SwitchBase.Thumb />
      </SwitchBase.Control>
      <SwitchBase.HiddenInput />
    </>
  );
}

const SwitchLabel = SwitchBase.Label;

function Switch({ className, children, ...props }: ArkSwitch.RootProps) {
  return (
    <SwitchBase.Root className={className} {...props}>
      <SwitchControl />
      {children}
    </SwitchBase.Root>
  );
}

function SwitchRootProvider({ className, children, ...props }: ArkSwitch.RootProviderProps) {
  return (
    <SwitchBase.RootProvider className={className} {...props}>
      <SwitchControl />
      {children}
    </SwitchBase.RootProvider>
  );
}

export { Switch, SwitchRootProvider, SwitchLabel, SwitchBase, switchVariants, type SwitchVariants };
