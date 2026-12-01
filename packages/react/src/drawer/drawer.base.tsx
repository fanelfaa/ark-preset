"use client";

import { Drawer as ArkDrawer } from "@ark-ui/react/drawer";
import { buttonVariants, drawerVariants, type ButtonVariants } from "@ark-preset/core";

const styles = drawerVariants();

const Root = ArkDrawer.Root;
const RootProvider = ArkDrawer.RootProvider;

function Trigger({ className, variant, size, ...props }: ArkDrawer.TriggerProps & ButtonVariants) {
  return <ArkDrawer.Trigger className={buttonVariants({ variant, size, className })} {...props} />;
}

function Backdrop({ className, ...props }: ArkDrawer.BackdropProps) {
  return <ArkDrawer.Backdrop className={styles.backdrop({ className })} {...props} />;
}

function Positioner({ className, ...props }: ArkDrawer.PositionerProps) {
  return <ArkDrawer.Positioner className={styles.positioner({ className })} {...props} />;
}

function Content({ className, ...props }: ArkDrawer.ContentProps) {
  return <ArkDrawer.Content className={styles.content({ className })} {...props} />;
}

function CloseTrigger({ className, ...props }: ArkDrawer.CloseTriggerProps) {
  return <ArkDrawer.CloseTrigger className={styles.closeTrigger({ className })} {...props} />;
}

function Title({ className, ...props }: ArkDrawer.TitleProps) {
  return <ArkDrawer.Title className={styles.title({ className })} {...props} />;
}

function Description({ className, ...props }: ArkDrawer.DescriptionProps) {
  return <ArkDrawer.Description className={styles.description({ className })} {...props} />;
}

function Grabber({ className, ...props }: ArkDrawer.GrabberProps) {
  return <ArkDrawer.Grabber className={styles.grabber({ className })} {...props} />;
}

function GrabberIndicator({ className, ...props }: ArkDrawer.GrabberIndicatorProps) {
  return (
    <ArkDrawer.GrabberIndicator className={styles.grabberIndicator({ className })} {...props} />
  );
}

const Context = ArkDrawer.Context;
const Indent = ArkDrawer.Indent;
const IndentBackground = ArkDrawer.IndentBackground;
const SwipeArea = ArkDrawer.SwipeArea;

export const Drawer = {
  Root,
  RootProvider,
  Trigger,
  Backdrop,
  Positioner,
  Content,
  CloseTrigger,
  Title,
  Description,
  Grabber,
  GrabberIndicator,
  Context,
  Indent,
  IndentBackground,
  SwipeArea,
};
