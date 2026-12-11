import { DialogBase } from "./dialog.base";

const Dialog = DialogBase.Root;
const DialogTrigger = DialogBase.Trigger;
const DialogHeader = DialogBase.Header;
const DialogTitle = DialogBase.Title;
const DialogDescription = DialogBase.Description;
const DialogFooter = DialogBase.Footer;
const DialogCloseTrigger = DialogBase.CloseTrigger;
const DialogUnstyledCloseTrigger = DialogBase.UnstyledCloseTrigger;
const DialogIconCloseTrigger = DialogBase.IconCloseTrigger;

export { default as DialogContent } from "./dialog-content.svelte";
export {
  Dialog,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogCloseTrigger,
  DialogUnstyledCloseTrigger,
  DialogIconCloseTrigger,
  DialogBase,
};
export { dialogVariants, type DialogVariants } from "@ark-preset/core";
