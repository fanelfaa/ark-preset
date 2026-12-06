"use client";

import { PasswordInput as ArkPasswordInput } from "@ark-ui/react/password-input";
import { passwordInputVariants, type PasswordInputVariants } from "@ark-preset/core";
import { PasswordInput as PasswordInputBase } from "./password-input.base";

function EyeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function PasswordInputControl(props: ArkPasswordInput.InputProps) {
  return (
    <PasswordInputBase.Control>
      <PasswordInputBase.Field {...props} />
      <PasswordInputBase.VisibilityTrigger>
        <PasswordInputBase.Indicator fallback={<EyeOffIcon />}>
          <EyeIcon />
        </PasswordInputBase.Indicator>
      </PasswordInputBase.VisibilityTrigger>
    </PasswordInputBase.Control>
  );
}

function PasswordInput({
  className,
  label,
  error,
  value,
  onChange,
  onBlur,
  name,
  placeholder,
  disabled,
  readOnly,
  required,
  id,
  autoComplete,
  type,
  form,
  ...rootProps
}: ArkPasswordInput.RootProps & ArkPasswordInput.InputProps & { label?: string; error?: boolean }) {
  const inputProps = {
    value,
    onChange,
    onBlur,
    name,
    placeholder,
    disabled,
    readOnly,
    required,
    id,
    autoComplete,
    type,
    form,
  };
  return (
    <PasswordInputBase.Root className={className} {...rootProps}>
      {label && <PasswordInputBase.Label error={error}>{label}</PasswordInputBase.Label>}
      <PasswordInputControl {...inputProps} />
    </PasswordInputBase.Root>
  );
}

function PasswordInputRootProvider({
  className,
  label,
  error,
  placeholder,
  ...props
}: ArkPasswordInput.RootProviderProps & {
  label?: string;
  error?: boolean;
  placeholder?: string;
}) {
  return (
    <PasswordInputBase.RootProvider className={className} {...props}>
      {label && <PasswordInputBase.Label error={error}>{label}</PasswordInputBase.Label>}
      <PasswordInputControl placeholder={placeholder} />
    </PasswordInputBase.RootProvider>
  );
}

export {
  PasswordInput,
  PasswordInputRootProvider,
  PasswordInputBase,
  passwordInputVariants,
  type PasswordInputVariants,
};
