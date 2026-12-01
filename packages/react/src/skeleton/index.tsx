"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { skeletonVariants, type SkeletonVariants } from "@ark-preset/core";

export type SkeletonProps = ComponentProps<typeof ark.div>;

function Skeleton({ className, ...props }: SkeletonProps) {
  return <ark.div className={skeletonVariants({ className })} {...props} />;
}

export { Skeleton, skeletonVariants, type SkeletonVariants };
