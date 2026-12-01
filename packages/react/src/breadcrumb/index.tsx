"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { breadcrumbVariants, type BreadcrumbVariants } from "@ark-preset/core";

const styles = breadcrumbVariants();

export type BreadcrumbProps = ComponentProps<typeof ark.nav>;
export type BreadcrumbListProps = ComponentProps<typeof ark.ol>;
export type BreadcrumbItemProps = ComponentProps<typeof ark.li>;
export type BreadcrumbLinkProps = ComponentProps<typeof ark.a>;
export type BreadcrumbPageProps = ComponentProps<typeof ark.span>;
export type BreadcrumbSeparatorProps = ComponentProps<typeof ark.li>;
export type BreadcrumbEllipsisProps = ComponentProps<typeof ark.span>;

function Breadcrumb({ className, ...props }: BreadcrumbProps) {
  return <ark.nav aria-label="breadcrumb" className={className} {...props} />;
}

function BreadcrumbList({ className, ...props }: BreadcrumbListProps) {
  return <ark.ol className={styles.list({ className })} {...props} />;
}

function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps) {
  return <ark.li className={styles.item({ className })} {...props} />;
}

function BreadcrumbLink({ className, ...props }: BreadcrumbLinkProps) {
  return <ark.a className={styles.link({ className })} {...props} />;
}

function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps) {
  return <ark.span className={styles.page({ className })} {...props} />;
}

function BreadcrumbSeparator({ className, children, ...props }: BreadcrumbSeparatorProps) {
  return (
    <ark.li className={styles.separator({ className })} {...props}>
      {children ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      )}
    </ark.li>
  );
}

function BreadcrumbEllipsis({ className, children, ...props }: BreadcrumbEllipsisProps) {
  return (
    <ark.span className={styles.ellipsis({ className })} {...props}>
      {children ?? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="1" />
          <circle cx="19" cy="12" r="1" />
          <circle cx="5" cy="12" r="1" />
        </svg>
      )}
    </ark.span>
  );
}

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  breadcrumbVariants,
  type BreadcrumbVariants,
};
