import { Dialog } from "@ark-ui/svelte/dialog";
import DialogTrigger from "./dialog-trigger.base.svelte";
import DialogBackdrop from "./dialog-backdrop.base.svelte";
import DialogPositioner from "./dialog-positioner.base.svelte";
import DialogContent from "./dialog-content.base.svelte";
import DialogCloseTrigger from "./dialog-close-trigger.base.svelte";
import DialogIconCloseTrigger from "./dialog-icon-close-trigger.base.svelte";
import DialogTitle from "./dialog-title.base.svelte";
import DialogDescription from "./dialog-description.base.svelte";
import DialogHeader from "./dialog-header.base.svelte";
import DialogFooter from "./dialog-footer.base.svelte";

export const DialogBase = {
  Root: Dialog.Root,
  RootProvider: Dialog.RootProvider,
  Trigger: DialogTrigger,
  Backdrop: DialogBackdrop,
  Positioner: DialogPositioner,
  Content: DialogContent,
  CloseTrigger: DialogCloseTrigger,
  UnstyledCloseTrigger: Dialog.CloseTrigger,
  IconCloseTrigger: DialogIconCloseTrigger,
  Title: DialogTitle,
  Description: DialogDescription,
  Header: DialogHeader,
  Footer: DialogFooter,
};
