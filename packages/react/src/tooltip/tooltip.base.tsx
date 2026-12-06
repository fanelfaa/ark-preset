"use client";

import type { CSSProperties } from "react";
import { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";
import { buttonVariants, tooltipVariants, type ButtonVariants } from "@ark-preset/core";

const styles = tooltipVariants();

const Root = ArkTooltip.Root;
const RootProvider = ArkTooltip.RootProvider;

function Trigger({ className, variant, size, ...props }: ArkTooltip.TriggerProps & ButtonVariants) {
  return <ArkTooltip.Trigger className={buttonVariants({ variant, size, className })} {...props} />;
}

function Positioner({ className, ...props }: ArkTooltip.PositionerProps) {
  return <ArkTooltip.Positioner className={styles.positioner({ className })} {...props} />;
}

function Content({ className, style, ...props }: ArkTooltip.ContentProps) {
  return (
    <ArkTooltip.Content
      className={styles.content({ className })}
      {...props}
      style={{ "--arrow-size": "10px", ...style } as CSSProperties}
    />
  );
}

function Arrow({ className, ...props }: ArkTooltip.ArrowProps) {
  return <ArkTooltip.Arrow className={styles.arrow({ className })} {...props} />;
}

function ArrowTip({ className, ...props }: ArkTooltip.ArrowTipProps) {
  return <ArkTooltip.ArrowTip className={styles.arrowTip({ className })} {...props} />;
}

export const Tooltip = {
  Root,
  RootProvider,
  Trigger,
  Positioner,
  Content,
  Arrow,
  ArrowTip,
};
