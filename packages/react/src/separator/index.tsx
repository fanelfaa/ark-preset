"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { separatorVariants, type SeparatorVariants } from "@ark-preset/core";

export type SeparatorProps = ComponentProps<typeof ark.div> & SeparatorVariants;

function Separator({ className, orientation, ...props }: SeparatorProps) {
  return (
    <ark.div
      className={separatorVariants({ orientation, className })}
      role="separator"
      aria-orientation={orientation ?? "horizontal"}
      {...props}
    />
  );
}

export { Separator, separatorVariants, type SeparatorVariants };
