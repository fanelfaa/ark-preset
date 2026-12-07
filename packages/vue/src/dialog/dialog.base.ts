import { DialogRoot, DialogRootProvider, DialogCloseTrigger } from "@ark-ui/vue/dialog";
import DialogTrigger from "./dialog-trigger.base.vue";
import DialogBackdrop from "./dialog-backdrop.base.vue";
import DialogPositioner from "./dialog-positioner.base.vue";
import DialogContent from "./dialog-content.base.vue";
import DialogCloseTriggerStyled from "./dialog-close-trigger.base.vue";
import DialogIconCloseTrigger from "./dialog-icon-close-trigger.base.vue";
import DialogTitle from "./dialog-title.base.vue";
import DialogDescription from "./dialog-description.base.vue";
import DialogHeader from "./dialog-header.base.vue";
import DialogFooter from "./dialog-footer.base.vue";

export const DialogBase = {
  Root: DialogRoot,
  RootProvider: DialogRootProvider,
  Trigger: DialogTrigger,
  Backdrop: DialogBackdrop,
  Positioner: DialogPositioner,
  Content: DialogContent,
  CloseTrigger: DialogCloseTriggerStyled,
  UnstyledCloseTrigger: DialogCloseTrigger,
  IconCloseTrigger: DialogIconCloseTrigger,
  Title: DialogTitle,
  Description: DialogDescription,
  Header: DialogHeader,
  Footer: DialogFooter,
};
