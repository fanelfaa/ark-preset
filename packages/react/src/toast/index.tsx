"use client";

import { Portal } from "@ark-ui/react/portal";
import {
  Toaster as ArkToaster,
  createToaster,
  type CreateToasterReturn,
} from "@ark-ui/react/toast";
import { toastVariants, type ToastVariants } from "@ark-preset/core";
import { Toast as ToastBase } from "./toast.base";

export type ToasterProps = {
  toaster: CreateToasterReturn;
  className?: string;
};

function Toaster({ className, ...props }: ToasterProps) {
  return (
    <Portal>
      <ArkToaster className={className} {...props}>
        {(toast) => (
          <ToastBase.Root variant={(toast.type as ToastVariants["variant"]) || "default"}>
            <div className="grid gap-1">
              {toast.title && <ToastBase.Title>{toast.title}</ToastBase.Title>}
              {toast.description && (
                <ToastBase.Description>{toast.description}</ToastBase.Description>
              )}
            </div>
            <ToastBase.CloseTrigger>✕</ToastBase.CloseTrigger>
            {toast.action && (
              <ToastBase.ActionTrigger>{toast.action.label}</ToastBase.ActionTrigger>
            )}
          </ToastBase.Root>
        )}
      </ArkToaster>
    </Portal>
  );
}

export { Toaster, createToaster, ToastBase, toastVariants, type ToastVariants };
