import { DialogCloseTrigger } from "@ark-ui/vue/dialog";
import { DialogBase } from "./dialog.base";

const Dialog = DialogBase.Root;
const DialogTrigger = DialogBase.Trigger;
const DialogHeader = DialogBase.Header;
const DialogTitle = DialogBase.Title;
const DialogDescription = DialogBase.Description;
const DialogFooter = DialogBase.Footer;
const DialogCloseTriggerStyled = DialogBase.CloseTrigger;
const DialogUnstyledCloseTrigger = DialogCloseTrigger;
const DialogIconCloseTrigger = DialogBase.IconCloseTrigger;

export { default as DialogContent } from "./dialog-content.vue";
export {
  Dialog,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogCloseTriggerStyled as DialogCloseTrigger,
  DialogUnstyledCloseTrigger,
  DialogIconCloseTrigger,
  DialogBase,
};
export { dialogVariants, type DialogVariants } from "@ark-preset/core";
