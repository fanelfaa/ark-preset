"use client";

import { Field as ArkField } from "@ark-ui/react/field";
import { textareaVariants, labelVariants, type TextareaVariants } from "@ark-preset/core";

const styles = textareaVariants();

function TextareaRoot({ className, ...props }: ArkField.RootProps) {
  return <ArkField.Root className={styles.root({ className })} {...props} />;
}

function TextareaLabel({ className, ...props }: ArkField.LabelProps) {
  return <ArkField.Label className={labelVariants({ className })} {...props} />;
}

function TextareaField({ className, error, ...props }: ArkField.TextareaProps & TextareaVariants) {
  return <ArkField.Textarea className={styles.textarea({ className, error })} {...props} />;
}

function TextareaDescription({ className, ...props }: ArkField.HelperTextProps) {
  return <ArkField.HelperText className={styles.description({ className })} {...props} />;
}

function TextareaErrorText({ className, ...props }: ArkField.ErrorTextProps) {
  return <ArkField.ErrorText className={styles.error({ className })} {...props} />;
}

export const Textarea = {
  Root: TextareaRoot,
  Label: TextareaLabel,
  Field: TextareaField,
  Description: TextareaDescription,
  ErrorText: TextareaErrorText,
};
