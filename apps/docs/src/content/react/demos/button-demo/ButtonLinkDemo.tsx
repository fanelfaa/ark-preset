/** @jsxImportSource react */
import { buttonVariants } from "@ark-preset/react";

export default function ButtonLinkDemo() {
  return (
    <a href="/react/components/badge" className={buttonVariants({ variant: "outline" })}>
      Go to Badge
    </a>
  );
}
