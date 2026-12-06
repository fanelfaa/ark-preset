"use client";

import type { ComponentProps } from "react";
import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { buttonVariants, dialogVariants, type ButtonVariants } from "@ark-preset/core";

const styles = dialogVariants();

function DialogTrigger({
  className,
  variant,
  size,
  ...props
}: ArkDialog.TriggerProps & ButtonVariants) {
  return <ArkDialog.Trigger className={buttonVariants({ variant, size, className })} {...props} />;
}

function DialogBackdrop({ className, ...props }: ArkDialog.BackdropProps) {
  return <ArkDialog.Backdrop className={styles.backdrop({ className })} {...props} />;
}

function DialogPositioner({ className, ...props }: ArkDialog.PositionerProps) {
  return <ArkDialog.Positioner className={styles.positioner({ className })} {...props} />;
}

function DialogContent({ className, ...props }: ArkDialog.ContentProps) {
  return <ArkDialog.Content className={styles.content({ className })} {...props} />;
}

function DialogCloseTrigger({
  className,
  variant,
  size,
  ...props
}: ArkDialog.CloseTriggerProps & ButtonVariants) {
  return (
    <ArkDialog.CloseTrigger className={buttonVariants({ variant, size, className })} {...props} />
  );
}

function DialogIconCloseTrigger({ className, ...props }: ArkDialog.CloseTriggerProps) {
  return <ArkDialog.CloseTrigger className={styles.closeTrigger({ className })} {...props} />;
}

function DialogTitle({ className, ...props }: ArkDialog.TitleProps) {
  return <ArkDialog.Title className={styles.title({ className })} {...props} />;
}

function DialogDescription({ className, ...props }: ArkDialog.DescriptionProps) {
  return <ArkDialog.Description className={styles.description({ className })} {...props} />;
}

function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={styles.header({ className })} {...props} />;
}

function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return <div className={styles.footer({ className })} {...props} />;
}

export const Dialog = {
  Root: ArkDialog.Root,
  RootProvider: ArkDialog.RootProvider,
  Trigger: DialogTrigger,
  Backdrop: DialogBackdrop,
  Positioner: DialogPositioner,
  Content: DialogContent,
  CloseTrigger: DialogCloseTrigger,
  UnstyledCloseTrigger: ArkDialog.CloseTrigger,
  IconCloseTrigger: DialogIconCloseTrigger,
  Title: DialogTitle,
  Description: DialogDescription,
  Header: DialogHeader,
  Footer: DialogFooter,
};
