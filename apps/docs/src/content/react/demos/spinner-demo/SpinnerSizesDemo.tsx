/** @jsxImportSource react */
import { Spinner } from "@ark-preset/react";

export default function SpinnerSizesDemo() {
  return (
    <div className="flex items-center gap-4">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  );
}
