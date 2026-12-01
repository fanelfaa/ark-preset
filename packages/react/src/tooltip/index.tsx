"use client";

import type { Tooltip as ArkTooltip } from "@ark-ui/react/tooltip";
import { Tooltip as TooltipBase } from "./tooltip.base";

const Tooltip = TooltipBase.Root;
const TooltipTrigger = TooltipBase.Trigger;

type TooltipContentProps = ArkTooltip.ContentProps & {
  /** When true, renders an arrow pointing to the trigger element */
  useArrow?: boolean;
};

function TooltipContent({ useArrow, children, ...props }: TooltipContentProps) {
  return (
    <TooltipBase.Positioner>
      <TooltipBase.Content {...props}>
        {useArrow && (
          <TooltipBase.Arrow>
            <TooltipBase.ArrowTip />
          </TooltipBase.Arrow>
        )}
        {children}
      </TooltipBase.Content>
    </TooltipBase.Positioner>
  );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipBase };

export { tooltipVariants, type TooltipVariants } from "@ark-preset/core";
