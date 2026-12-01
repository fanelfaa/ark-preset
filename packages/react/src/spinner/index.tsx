"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { spinnerVariants, type SpinnerVariants } from "@ark-preset/core";

export type SpinnerProps = ComponentProps<typeof ark.span> & SpinnerVariants;

function Spinner({ className, size, ...props }: SpinnerProps) {
  return (
    <ark.span
      className={spinnerVariants({ size, className })}
      role="status"
      aria-label="Loading"
      {...props}
    >
      <svg
        className="block size-full"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </ark.span>
  );
}

export { Spinner, spinnerVariants, type SpinnerVariants };
