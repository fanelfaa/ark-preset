import { Dialog } from "@ark-ui/svelte/dialog";
import AlertDialogRoot from "./alert-dialog-root.base.svelte";
import AlertDialogTrigger from "./alert-dialog-trigger.base.svelte";
import AlertDialogBackdrop from "./alert-dialog-backdrop.base.svelte";
import AlertDialogPositioner from "./alert-dialog-positioner.base.svelte";
import AlertDialogContent from "./alert-dialog-content.base.svelte";
import AlertDialogCloseTrigger from "./alert-dialog-close-trigger.base.svelte";
import AlertDialogTitle from "./alert-dialog-title.base.svelte";
import AlertDialogDescription from "./alert-dialog-description.base.svelte";
import AlertDialogHeader from "./alert-dialog-header.base.svelte";
import AlertDialogFooter from "./alert-dialog-footer.base.svelte";
import AlertDialogAction from "./alert-dialog-action.base.svelte";

export const AlertDialogBase = {
  Root: AlertDialogRoot,
  RootProvider: Dialog.RootProvider,
  Trigger: AlertDialogTrigger,
  Backdrop: AlertDialogBackdrop,
  Positioner: AlertDialogPositioner,
  Content: AlertDialogContent,
  CloseTrigger: AlertDialogCloseTrigger,
  UnstyledCloseTrigger: Dialog.CloseTrigger,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Header: AlertDialogHeader,
  Footer: AlertDialogFooter,
  Cancel: AlertDialogCloseTrigger,
  Action: AlertDialogAction,
};
