/** @jsxImportSource react */
import { Skeleton } from "@ark-preset/react";

export default function SkeletonCustomizingDemo() {
  return (
    <div className="flex flex-col gap-4">
      {/* Circle for avatars */}
      <Skeleton className="size-10 rounded-full" />

      {/* Text line */}
      <Skeleton className="h-4 w-[250px]" />

      {/* Button placeholder */}
      <Skeleton className="h-9 w-24 rounded-md" />

      {/* Full-width card */}
      <Skeleton className="h-32 w-full rounded-xl" />
    </div>
  );
}
