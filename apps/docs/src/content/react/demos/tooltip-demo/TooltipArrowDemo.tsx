/** @jsxImportSource react */
import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/react";

export default function TooltipArrowDemo() {
  return (
    <div className="flex justify-center">
      <Tooltip>
        <TooltipTrigger>With Arrow</TooltipTrigger>
        <TooltipContent useArrow>Tooltip with arrow</TooltipContent>
      </Tooltip>
    </div>
  );
}
