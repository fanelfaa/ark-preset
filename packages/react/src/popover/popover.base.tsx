"use client";

import type { CSSProperties } from "react";
import { Popover as ArkPopover } from "@ark-ui/react/popover";
import { buttonVariants, popoverVariants, type ButtonVariants } from "@ark-preset/core";

const styles = popoverVariants();

const Root = ArkPopover.Root;
const RootProvider = ArkPopover.RootProvider;

function Trigger({ className, variant, size, ...props }: ArkPopover.TriggerProps & ButtonVariants) {
  return <ArkPopover.Trigger className={buttonVariants({ variant, size, className })} {...props} />;
}

function Content({ className, style, ...props }: ArkPopover.ContentProps) {
  return (
    <ArkPopover.Content
      className={styles.content({ className })}
      style={{ "--arrow-size": "10px", ...style } as CSSProperties}
      {...props}
    />
  );
}

function Title({ className, ...props }: ArkPopover.TitleProps) {
  return <ArkPopover.Title className={styles.title({ className })} {...props} />;
}

function Description({ className, ...props }: ArkPopover.DescriptionProps) {
  return <ArkPopover.Description className={styles.description({ className })} {...props} />;
}

function CloseTrigger({ className, ...props }: ArkPopover.CloseTriggerProps) {
  return <ArkPopover.CloseTrigger className={styles.closeTrigger({ className })} {...props} />;
}

function Arrow({ className, children, ...props }: ArkPopover.ArrowProps) {
  return (
    <ArkPopover.Arrow className={styles.arrow({ className })} {...props}>
      {children ?? <ArkPopover.ArrowTip className={styles.arrowTip()} />}
    </ArkPopover.Arrow>
  );
}

function Indicator({ className, ...props }: ArkPopover.IndicatorProps) {
  return <ArkPopover.Indicator className={styles.indicator({ className })} {...props} />;
}

function Positioner({ className, ...props }: ArkPopover.PositionerProps) {
  return <ArkPopover.Positioner className={styles.positioner({ className })} {...props} />;
}

const Anchor = ArkPopover.Anchor;
const ArrowTip = ArkPopover.ArrowTip;
const Context = ArkPopover.Context;

export const Popover = {
  Root,
  RootProvider,
  Trigger,
  Content,
  Title,
  Description,
  CloseTrigger,
  Arrow,
  Indicator,
  Positioner,
  Anchor,
  ArrowTip,
  Context,
};
