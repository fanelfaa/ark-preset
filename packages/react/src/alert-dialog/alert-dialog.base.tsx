"use client";

import type { ComponentProps } from "react";
import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { ark } from "@ark-ui/react/factory";
import { alertDialogVariants, buttonVariants, type ButtonVariants } from "@ark-preset/core";

const styles = alertDialogVariants();

function AlertDialogRoot({ role = "alertdialog", ...props }: ArkDialog.RootProps) {
  return <ArkDialog.Root role={role} {...props} />;
}

const AlertDialogRootProvider = ArkDialog.RootProvider;

function AlertDialogTrigger({
  className,
  variant,
  size,
  ...props
}: ArkDialog.TriggerProps & ButtonVariants) {
  return <ArkDialog.Trigger className={buttonVariants({ variant, size, className })} {...props} />;
}

function AlertDialogBackdrop({ className, ...props }: ArkDialog.BackdropProps) {
  return <ArkDialog.Backdrop className={styles.backdrop({ className })} {...props} />;
}

function AlertDialogPositioner({ className, ...props }: ArkDialog.PositionerProps) {
  return <ArkDialog.Positioner className={styles.positioner({ className })} {...props} />;
}

function AlertDialogContent({ className, ...props }: ArkDialog.ContentProps) {
  return <ArkDialog.Content className={styles.content({ className })} {...props} />;
}

function AlertDialogCloseTrigger({
  className,
  variant,
  size,
  ...props
}: ArkDialog.CloseTriggerProps & ButtonVariants) {
  return (
    <ArkDialog.CloseTrigger className={buttonVariants({ variant, size, className })} {...props} />
  );
}

function AlertDialogTitle({ className, ...props }: ArkDialog.TitleProps) {
  return <ArkDialog.Title className={styles.title({ className })} {...props} />;
}

function AlertDialogDescription({ className, ...props }: ArkDialog.DescriptionProps) {
  return <ArkDialog.Description className={styles.description({ className })} {...props} />;
}

function AlertDialogHeader({ className, ...props }: ComponentProps<typeof ark.div>) {
  return <ark.div className={styles.header({ className })} {...props} />;
}

function AlertDialogFooter({ className, ...props }: ComponentProps<typeof ark.div>) {
  return <ark.div className={styles.footer({ className })} {...props} />;
}

function AlertDialogAction({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ComponentProps<typeof ark.button> & ButtonVariants) {
  return (
    <ark.button type={type} className={buttonVariants({ variant, size, className })} {...props} />
  );
}

export const AlertDialog = {
  Root: AlertDialogRoot,
  RootProvider: AlertDialogRootProvider,
  Trigger: AlertDialogTrigger,
  Backdrop: AlertDialogBackdrop,
  Positioner: AlertDialogPositioner,
  Content: AlertDialogContent,
  CloseTrigger: AlertDialogCloseTrigger,
  UnstyledCloseTrigger: ArkDialog.CloseTrigger,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Header: AlertDialogHeader,
  Footer: AlertDialogFooter,
  Cancel: AlertDialogCloseTrigger,
  Action: AlertDialogAction,
};
