"use client";

import { Toast as ArkToast } from "@ark-ui/react/toast";
import { type ToastVariants, toastVariants } from "@ark-preset/core";

const styles = toastVariants();

function Root({ className, variant, ...props }: ArkToast.RootProps & ToastVariants) {
  return <ArkToast.Root className={styles.root({ className, variant })} {...props} />;
}

function Title({ className, ...props }: ArkToast.TitleProps) {
  return <ArkToast.Title className={styles.title({ className })} {...props} />;
}

function Description({ className, ...props }: ArkToast.DescriptionProps) {
  return <ArkToast.Description className={styles.description({ className })} {...props} />;
}

function CloseTrigger({ className, ...props }: ArkToast.CloseTriggerProps) {
  return <ArkToast.CloseTrigger className={styles.closeTrigger({ className })} {...props} />;
}

function ActionTrigger({ className, ...props }: ArkToast.ActionTriggerProps) {
  return <ArkToast.ActionTrigger className={styles.actionTrigger({ className })} {...props} />;
}

export const Toast = { Root, Title, Description, CloseTrigger, ActionTrigger };
