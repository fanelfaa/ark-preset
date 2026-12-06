"use client";

import { Field as ArkField } from "@ark-ui/react/field";
import { type TextareaVariants } from "@ark-preset/core";
import { Textarea as TextareaBase } from "./textarea.base";

type TextareaProps = {
  label?: string;
  description?: string;
  error?: string;
} & ArkField.TextareaProps &
  Omit<TextareaVariants, "error">;

function Textarea({ className, label, description, error, ...props }: TextareaProps) {
  return (
    <TextareaBase.Root className={className} invalid={!!error}>
      {label && <TextareaBase.Label>{label}</TextareaBase.Label>}
      <TextareaBase.Field error={!!error} {...props} />
      {description && !error && <TextareaBase.Description>{description}</TextareaBase.Description>}
      {error && <TextareaBase.ErrorText>{error}</TextareaBase.ErrorText>}
    </TextareaBase.Root>
  );
}

export { Textarea, TextareaBase };
export { textareaVariants, type TextareaVariants } from "@ark-preset/core";
