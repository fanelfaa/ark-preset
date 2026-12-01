"use client";

import { Toggle as ArkToggle } from "@ark-ui/react/toggle";
import { toggleVariants, type ToggleVariants } from "@ark-preset/core";

const styles = toggleVariants();

function Root({ className, size, ...props }: ArkToggle.RootProps & ToggleVariants) {
  return <ArkToggle.Root className={styles.root({ className, size })} {...props} />;
}

function Indicator({ className, ...props }: ArkToggle.IndicatorProps) {
  return <ArkToggle.Indicator className={styles.indicator({ className })} {...props} />;
}

const Context = ArkToggle.Context;

export const Toggle = { Root, Indicator, Context };
