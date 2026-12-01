"use client";

import { Checkbox as ArkCheckbox } from "@ark-ui/react/checkbox";
import { checkboxVariants, type CheckboxVariants } from "@ark-preset/core";
import { Checkbox as CheckboxBase } from "./checkbox.base";

const CheckboxLabel = CheckboxBase.Label;

function CheckboxControl() {
  return (
    <>
      <CheckboxBase.Control>
        <CheckboxBase.Indicator>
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
            className="size-3.5"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </CheckboxBase.Indicator>
        <CheckboxBase.Indicator indeterminate>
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
            className="size-3.5"
          >
            <path d="M5 12h14" />
          </svg>
        </CheckboxBase.Indicator>
      </CheckboxBase.Control>
      <CheckboxBase.HiddenInput />
    </>
  );
}

function Checkbox({ className, children, ...props }: ArkCheckbox.RootProps) {
  return (
    <CheckboxBase.Root className={className} {...props}>
      <CheckboxControl />
      {children}
    </CheckboxBase.Root>
  );
}

function CheckboxRootProvider({ className, children, ...props }: ArkCheckbox.RootProviderProps) {
  return (
    <CheckboxBase.RootProvider className={className} {...props}>
      <CheckboxControl />
      {children}
    </CheckboxBase.RootProvider>
  );
}

export {
  Checkbox,
  CheckboxRootProvider,
  CheckboxLabel,
  CheckboxBase,
  checkboxVariants,
  type CheckboxVariants,
};
