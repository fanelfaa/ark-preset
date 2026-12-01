/** @jsxImportSource react */
import { Tooltip, TooltipBase } from "@ark-preset/react";

export default function TooltipManualArrowDemo() {
  return (
    <div className="flex justify-center">
      <Tooltip>
        <TooltipBase.Trigger>Manual Arrow</TooltipBase.Trigger>
        <TooltipBase.Positioner>
          <TooltipBase.Content>
            <TooltipBase.Arrow className="[--arrow-size:14px]">
              <TooltipBase.ArrowTip />
            </TooltipBase.Arrow>
            Custom arrow size
          </TooltipBase.Content>
        </TooltipBase.Positioner>
      </Tooltip>
    </div>
  );
}
