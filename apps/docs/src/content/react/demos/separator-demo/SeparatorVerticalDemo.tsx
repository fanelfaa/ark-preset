/** @jsxImportSource react */
import { Separator } from "@ark-preset/react";

export default function SeparatorVerticalDemo() {
  return (
    <div className="flex h-10 items-center gap-4">
      <span>Left</span>
      <Separator orientation="vertical" />
      <span>Right</span>
    </div>
  );
}
