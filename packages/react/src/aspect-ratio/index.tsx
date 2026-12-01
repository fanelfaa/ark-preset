"use client";

import type { ComponentProps } from "react";
import { ark } from "@ark-ui/react/factory";
import { aspectRatioVariants, type AspectRatioVariants } from "@ark-preset/core";

export type AspectRatioProps = ComponentProps<typeof ark.div> & {
  ratio?: number;
};

function AspectRatio({ className, ratio = 16 / 9, style, children, ...props }: AspectRatioProps) {
  return (
    <ark.div
      className={aspectRatioVariants({ className })}
      style={{ paddingBottom: `${100 / ratio}%`, ...style }}
      {...props}
    >
      <ark.div className="absolute inset-0" style={{ position: "absolute", inset: 0 }}>
        {children}
      </ark.div>
    </ark.div>
  );
}

export { AspectRatio, aspectRatioVariants, type AspectRatioVariants };
