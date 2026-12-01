"use client";

import { HoverCard as ArkHoverCard } from "@ark-ui/react/hover-card";
import { Portal } from "@ark-ui/react/portal";
import { buttonVariants, hoverCardVariants, type ButtonVariants } from "@ark-preset/core";

const styles = hoverCardVariants();

const Root = ArkHoverCard.Root;
const RootProvider = ArkHoverCard.RootProvider;

function Trigger({
  className,
  variant,
  size,
  ...props
}: ArkHoverCard.TriggerProps & ButtonVariants) {
  return (
    <ArkHoverCard.Trigger className={buttonVariants({ variant, size, className })} {...props} />
  );
}

function Positioner({ className, ...props }: ArkHoverCard.PositionerProps) {
  return (
    <Portal>
      <ArkHoverCard.Positioner className={styles.positioner({ className })} {...props} />
    </Portal>
  );
}

function Content({ className, ...props }: ArkHoverCard.ContentProps) {
  return <ArkHoverCard.Content className={styles.content({ className })} {...props} />;
}

function Arrow({ className, ...props }: ArkHoverCard.ArrowProps) {
  return <ArkHoverCard.Arrow className={styles.arrow({ className })} {...props} />;
}

function ArrowTip({ className, ...props }: ArkHoverCard.ArrowTipProps) {
  return <ArkHoverCard.ArrowTip className={styles.arrowTip({ className })} {...props} />;
}

export const HoverCard = {
  Root,
  RootProvider,
  Trigger,
  Positioner,
  Content,
  Arrow,
  ArrowTip,
};
