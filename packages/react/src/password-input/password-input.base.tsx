"use client";

import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input";
import { passwordInputVariants, labelVariants } from "@ark-preset/core";

const styles = passwordInputVariants();

function PasswordInputRoot({ className, ...props }: ArkPasswordInput.RootProps) {
  return <ArkPasswordInput.Root className={styles.root({ className })} {...props} />;
}

function PasswordInputRootProvider({ className, ...props }: ArkPasswordInput.RootProviderProps) {
  return <ArkPasswordInput.RootProvider className={styles.root({ className })} {...props} />;
}

function PasswordInputLabel({
  className,
  error,
  ...props
}: ArkPasswordInput.LabelProps & { error?: boolean }) {
  return <ArkPasswordInput.Label className={labelVariants({ className, error })} {...props} />;
}

function PasswordInputControl({ className, ...props }: ArkPasswordInput.ControlProps) {
  return <ArkPasswordInput.Control className={styles.control({ className })} {...props} />;
}

function PasswordInputField({ className, ...props }: ArkPasswordInput.InputProps) {
  return <ArkPasswordInput.Input className={styles.input({ className })} {...props} />;
}

function PasswordInputVisibilityTrigger({
  className,
  ...props
}: ArkPasswordInput.VisibilityTriggerProps) {
  return (
    <ArkPasswordInput.VisibilityTrigger
      className={styles.visibilityTrigger({ className })}
      {...props}
    />
  );
}

function PasswordInputIndicator({ className, ...props }: ArkPasswordInput.IndicatorProps) {
  return <ArkPasswordInput.Indicator className={styles.indicator({ className })} {...props} />;
}

export const PasswordInput = {
  Root: PasswordInputRoot,
  RootProvider: PasswordInputRootProvider,
  Label: PasswordInputLabel,
  Control: PasswordInputControl,
  Field: PasswordInputField,
  VisibilityTrigger: PasswordInputVisibilityTrigger,
  Indicator: PasswordInputIndicator,
};
