import { DialogRootProvider, DialogCloseTrigger } from "@ark-ui/vue/dialog";
import AlertDialogRoot from "./alert-dialog-root.base.vue";
import AlertDialogTrigger from "./alert-dialog-trigger.base.vue";
import AlertDialogBackdrop from "./alert-dialog-backdrop.base.vue";
import AlertDialogPositioner from "./alert-dialog-positioner.base.vue";
import AlertDialogContent from "./alert-dialog-content.base.vue";
import AlertDialogCloseTrigger from "./alert-dialog-close-trigger.base.vue";
import AlertDialogTitle from "./alert-dialog-title.base.vue";
import AlertDialogDescription from "./alert-dialog-description.base.vue";
import AlertDialogHeader from "./alert-dialog-header.base.vue";
import AlertDialogFooter from "./alert-dialog-footer.base.vue";
import AlertDialogAction from "./alert-dialog-action.base.vue";

export const AlertDialogBase = {
  Root: AlertDialogRoot,
  RootProvider: DialogRootProvider,
  Trigger: AlertDialogTrigger,
  Backdrop: AlertDialogBackdrop,
  Positioner: AlertDialogPositioner,
  Content: AlertDialogContent,
  CloseTrigger: AlertDialogCloseTrigger,
  UnstyledCloseTrigger: DialogCloseTrigger,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Header: AlertDialogHeader,
  Footer: AlertDialogFooter,
  Cancel: AlertDialogCloseTrigger,
  Action: AlertDialogAction,
};
