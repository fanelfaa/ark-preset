/** @jsxImportSource react */
import { Spinner } from "@ark-preset/react";

export default function SpinnerWithTextDemo() {
  return (
    <div className="flex items-center gap-2">
      <Spinner size="sm" />
      <span className="text-sm text-muted-foreground">Loading...</span>
    </div>
  );
}
