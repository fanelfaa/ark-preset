"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { alertVariants, type AlertVariants } from "@ark-preset/core";

const styles = alertVariants();

export type AlertProps = ComponentProps<typeof ark.div> & AlertVariants;
export type AlertTitleProps = ComponentProps<typeof ark.h5>;
export type AlertDescriptionProps = ComponentProps<typeof ark.div>;
export type AlertActionProps = ComponentProps<typeof ark.div>;

function Alert({ className, variant, ...props }: AlertProps) {
  return <ark.div role="alert" className={styles.root({ variant, className })} {...props} />;
}

function AlertTitle({ className, ...props }: AlertTitleProps) {
  return <ark.h5 className={styles.title({ className })} {...props} />;
}

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return <ark.div className={styles.description({ className })} {...props} />;
}

function AlertAction({ className, ...props }: AlertActionProps) {
  return <ark.div className={styles.action({ className })} {...props} />;
}

export { Alert, AlertTitle, AlertDescription, AlertAction, alertVariants, type AlertVariants };
