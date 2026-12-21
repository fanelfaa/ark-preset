/** @jsxImportSource react */
import { Button } from "@ark-preset/react";

function SpinnerIcon(props: React.ComponentProps<"span">) {
  return (
    <span
      className="inline-block size-5 animate-spin text-muted-foreground shrink-0"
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
    </span>
  );
}

export default function ButtonSpinnerDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled variant="outline" size="icon">
          <SpinnerIcon />
        </Button>
        <Button disabled variant="outline">
          <SpinnerIcon data-icon="inline-start" />
          Loading...
        </Button>
        <Button disabled variant="outline">
          Saving
          <SpinnerIcon data-icon="inline-end" />
        </Button>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button disabled emphasis className="[&_[role=status]]:text-inherit" size="icon">
          <SpinnerIcon />
        </Button>
        <Button disabled emphasis className="[&_[role=status]]:text-inherit">
          <SpinnerIcon data-icon="inline-start" />
          Loading...
        </Button>
        <Button disabled emphasis className="[&_[role=status]]:text-inherit">
          Saving
          <SpinnerIcon data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}
