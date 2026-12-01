/** @jsxImportSource react */
import { Skeleton } from "@ark-preset/react";

export default function SkeletonAvatarDemo() {
  return (
    <div className="flex items-center gap-4">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-3 w-[160px]" />
      </div>
    </div>
  );
}
