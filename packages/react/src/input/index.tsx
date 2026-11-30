"use client";

import { Field as ArkField } from "@ark-ui/react/field";
import { inputVariants, type InputVariants } from "@ark-preset/core";
import { Input as InputBase } from "./input.base";

export type InputProps = {
  label?: string;
  description?: string;
  error?: string;
} & ArkField.InputProps &
  Omit<InputVariants, "error">;

function Input({ className, label, description, error, ...props }: InputProps) {
  return (
    <InputBase.Root className={className} invalid={!!error}>
      {label && <InputBase.Label>{label}</InputBase.Label>}
      <InputBase.Field error={!!error} {...props} />
      {description && !error && <InputBase.Description>{description}</InputBase.Description>}
      {error && <InputBase.ErrorText>{error}</InputBase.ErrorText>}
    </InputBase.Root>
  );
}

export { Input, InputBase, inputVariants, type InputVariants };
