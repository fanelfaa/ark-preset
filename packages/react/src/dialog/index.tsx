"use client";

import { Dialog as ArkDialog } from "@ark-ui/react/dialog";
import { Portal } from "@ark-ui/react/portal";
import { dialogVariants, type DialogVariants } from "@ark-preset/core";
import { Dialog as DialogBase } from "./dialog.base";

function DialogContent({ className, children, ...props }: ArkDialog.ContentProps) {
  return (
    <Portal>
      <DialogBase.Backdrop />
      <DialogBase.Positioner>
        <DialogBase.Content className={className} {...props}>
          {children}
          <DialogBase.IconCloseTrigger aria-label="Close">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </DialogBase.IconCloseTrigger>
        </DialogBase.Content>
      </DialogBase.Positioner>
    </Portal>
  );
}

const Dialog = DialogBase.Root;
const DialogTrigger = DialogBase.Trigger;
const DialogHeader = DialogBase.Header;
const DialogTitle = DialogBase.Title;
const DialogDescription = DialogBase.Description;
const DialogFooter = DialogBase.Footer;
const DialogCloseTrigger = DialogBase.CloseTrigger;
const DialogUnstyledCloseTrigger = ArkDialog.CloseTrigger;
const DialogIconCloseTrigger = DialogBase.IconCloseTrigger;

export {
  Dialog,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogContent,
  DialogCloseTrigger,
  DialogUnstyledCloseTrigger,
  DialogIconCloseTrigger,
  DialogBase,
  dialogVariants,
  type DialogVariants,
};
