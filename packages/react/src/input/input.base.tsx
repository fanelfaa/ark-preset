"use client";

import { Field as ArkField } from "@ark-ui/react/field";
import { inputVariants, labelVariants, type InputVariants } from "@ark-preset/core";

const styles = inputVariants();

function InputRoot({ className, ...props }: ArkField.RootProps) {
  return <ArkField.Root className={styles.root({ className })} {...props} />;
}

function InputLabel({ className, ...props }: ArkField.LabelProps) {
  return <ArkField.Label className={labelVariants({ className })} {...props} />;
}

function InputField({ className, error, ...props }: ArkField.InputProps & InputVariants) {
  return <ArkField.Input className={styles.input({ className, error })} {...props} />;
}

function InputDescription({ className, ...props }: ArkField.HelperTextProps) {
  return <ArkField.HelperText className={styles.description({ className })} {...props} />;
}

function InputErrorText({ className, ...props }: ArkField.ErrorTextProps) {
  return <ArkField.ErrorText className={styles.error({ className })} {...props} />;
}

export const Input = {
  Root: InputRoot,
  Label: InputLabel,
  Field: InputField,
  Description: InputDescription,
  ErrorText: InputErrorText,
};
