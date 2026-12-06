"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { badgeVariants, type BadgeVariants } from "@ark-preset/core";

export type BadgeProps = ComponentProps<typeof ark.span> & BadgeVariants;

function Badge({ className, variant, ...props }: BadgeProps) {
  return <ark.span className={badgeVariants({ variant, className })} {...props} />;
}

export { Badge, badgeVariants, type BadgeVariants };
