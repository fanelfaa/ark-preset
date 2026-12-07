import { DialogCloseTrigger } from "@ark-ui/vue/dialog";
import { AlertDialogBase } from "./alert-dialog.base";

const AlertDialog = AlertDialogBase.Root;
const AlertDialogTrigger = AlertDialogBase.Trigger;
const AlertDialogHeader = AlertDialogBase.Header;
const AlertDialogTitle = AlertDialogBase.Title;
const AlertDialogDescription = AlertDialogBase.Description;
const AlertDialogFooter = AlertDialogBase.Footer;
const AlertDialogCancel = AlertDialogBase.Cancel;
const AlertDialogAction = AlertDialogBase.Action;
const AlertDialogUnstyledCloseTrigger = DialogCloseTrigger;

export { default as AlertDialogContent } from "./alert-dialog-content.vue";
export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogUnstyledCloseTrigger,
  AlertDialogBase,
};
export { alertDialogVariants, type AlertDialogVariants } from "@ark-preset/core";
