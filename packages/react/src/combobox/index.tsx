"use client";

import type { ComponentProps, ReactNode } from "react";
import { Combobox as ArkCombobox } from "@ark-ui/react/combobox";
import { Portal } from "@ark-ui/react/portal";
import { Combobox as ComboboxBase } from "./combobox.base";
import { ScrollArea } from "../scroll-area";

const Combobox = ComboboxBase.Root;
const ComboboxLabel = ComboboxBase.Label;
const ComboboxRootProvider = ComboboxBase.RootProvider;

type InputTriggerProps = ComponentProps<typeof ArkCombobox.Input> & {
  className?: string;
  clearable?: boolean;
};

function ComboboxInputTrigger({ className, clearable = false, ...props }: InputTriggerProps) {
  return (
    <ComboboxBase.Control className={className}>
      <ComboboxBase.Input {...props} />
      {clearable && (
        <ComboboxBase.ClearTrigger>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </ComboboxBase.ClearTrigger>
      )}
      <ComboboxBase.Trigger>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </ComboboxBase.Trigger>
    </ComboboxBase.Control>
  );
}

type ContentProps = ComponentProps<typeof ArkCombobox.Content> & {
  className?: string;
  children?: ReactNode;
};

function ComboboxContent({ className, children, ...props }: ContentProps) {
  return (
    <Portal>
      <ComboboxBase.Positioner>
        <ComboboxBase.Content className={className} {...props}>
          <ComboboxBase.List>
            <ScrollArea className="max-h-60" orientation="vertical">
              {children}
            </ScrollArea>
          </ComboboxBase.List>
        </ComboboxBase.Content>
      </ComboboxBase.Positioner>
    </Portal>
  );
}

type ItemProps = ComponentProps<typeof ArkCombobox.Item> & {
  className?: string;
  children?: ReactNode;
};

function ComboboxItem({ className, children, ...props }: ItemProps) {
  return (
    <ComboboxBase.Item className={className} {...props}>
      <ComboboxBase.ItemText>{children}</ComboboxBase.ItemText>
      <ComboboxBase.ItemIndicator>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </ComboboxBase.ItemIndicator>
    </ComboboxBase.Item>
  );
}

export {
  Combobox,
  ComboboxLabel,
  ComboboxInputTrigger,
  ComboboxContent,
  ComboboxItem,
  ComboboxRootProvider,
  ComboboxBase,
};
export { comboboxVariants, type ComboboxVariants } from "@ark-preset/core";
