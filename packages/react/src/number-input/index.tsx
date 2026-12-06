"use client";

import type { NumberInput as ArkNumberInput } from "@ark-ui/react/number-input";
import { NumberInput as NumberInputBase } from "./number-input.base";

const NumberInputControl = () => (
  <>
    <NumberInputBase.Control>
      <NumberInputBase.Input />
      <NumberInputBase.TriggerGroup>
        <NumberInputBase.IncrementTrigger>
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
            <path d="m18 15-6-6-6 6" />
          </svg>
        </NumberInputBase.IncrementTrigger>
        <NumberInputBase.DecrementTrigger>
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
            <path d="m6 9 6 6 6-6" />
          </svg>
        </NumberInputBase.DecrementTrigger>
      </NumberInputBase.TriggerGroup>
    </NumberInputBase.Control>
    <NumberInputBase.Scrubber>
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
        <circle cx="9" cy="12" r="1" />
        <circle cx="15" cy="12" r="1" />
        <circle cx="9" cy="5" r="1" />
        <circle cx="15" cy="5" r="1" />
        <circle cx="9" cy="19" r="1" />
        <circle cx="15" cy="19" r="1" />
      </svg>
    </NumberInputBase.Scrubber>
  </>
);

type NumberInputProps = Omit<ArkNumberInput.RootProps, "children"> & {
  label?: string;
  className?: string;
  error?: boolean;
};

function NumberInput({ className, label, disabled, error, ...props }: NumberInputProps) {
  return (
    <NumberInputBase.Root className={className} disabled={disabled} invalid={error} {...props}>
      {label && <NumberInputBase.Label>{label}</NumberInputBase.Label>}
      <NumberInputControl />
    </NumberInputBase.Root>
  );
}

export { NumberInput, NumberInputBase };

export { numberInputVariants, type NumberInputVariants } from "@ark-preset/core";
