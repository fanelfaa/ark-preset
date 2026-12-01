"use client";

import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { alertDialogVariants, type AlertDialogVariants } from "@ark-preset/core";
import { AlertDialog as AlertDialogBase } from "./alert-dialog.base";

function AlertDialogContent({ className, children, ...props }: ArkDialog.ContentProps) {
  return (
    <Portal>
      <AlertDialogBase.Backdrop />
      <AlertDialogBase.Positioner>
        <AlertDialogBase.Content className={className} {...props}>
          {children}
        </AlertDialogBase.Content>
      </AlertDialogBase.Positioner>
    </Portal>
  );
}

const AlertDialog = AlertDialogBase.Root;
const AlertDialogTrigger = AlertDialogBase.Trigger;
const AlertDialogHeader = AlertDialogBase.Header;
const AlertDialogTitle = AlertDialogBase.Title;
const AlertDialogDescription = AlertDialogBase.Description;
const AlertDialogFooter = AlertDialogBase.Footer;
const AlertDialogCancel = AlertDialogBase.Cancel;
const AlertDialogAction = AlertDialogBase.Action;
const AlertDialogUnstyledCloseTrigger = ArkDialog.CloseTrigger;

export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogContent,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogUnstyledCloseTrigger,
  AlertDialogBase,
  alertDialogVariants,
  type AlertDialogVariants,
};
