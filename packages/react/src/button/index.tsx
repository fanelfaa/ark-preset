"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { buttonVariants, type ButtonVariants } from "@ark-preset/core";

export type ButtonProps = ComponentProps<typeof ark.button> & ButtonVariants;

function Button({ className, variant, size, emphasis, ...props }: ButtonProps) {
  return (
    <ark.button className={buttonVariants({ variant, size, emphasis, className })} {...props} />
  );
}

export { Button, buttonVariants, type ButtonVariants };
