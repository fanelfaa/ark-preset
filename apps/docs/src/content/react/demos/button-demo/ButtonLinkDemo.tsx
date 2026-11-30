/** @jsxImportSource react */
import { buttonVariants } from "@ark-preset/react";

export default function ButtonLinkDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <a className={buttonVariants({ variant: "link" })} href="#">
        Click here
      </a>
    </div>
  );
}
