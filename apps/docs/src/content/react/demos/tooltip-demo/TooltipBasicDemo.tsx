/** @jsxImportSource react */
import { Tooltip, TooltipTrigger, TooltipContent } from "@ark-preset/react";

export default function TooltipBasicDemo() {
  return (
    <Tooltip>
      <TooltipTrigger>Hover me</TooltipTrigger>
      <TooltipContent>Tooltip content</TooltipContent>
    </Tooltip>
  );
}
