/** @jsxImportSource react */
import { AspectRatio } from "@ark-preset/react";

export default function AspectRatioSquareDemo() {
  return (
    <div className="w-full max-w-sm">
      <AspectRatio ratio={1 / 1}>
        <div className="flex size-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          Square Content
        </div>
      </AspectRatio>
    </div>
  );
}
