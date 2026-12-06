"use client";

import type { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible";
import { Collapsible as CollapsibleBase } from "./collapsible.base";

const Collapsible = CollapsibleBase.Root;

function CollapsibleIndicator({ children, ...props }: ArkCollapsible.IndicatorProps) {
  return (
    <CollapsibleBase.Indicator {...props}>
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
          <path d="m6 9 6 6 6-6" />
        </svg>
      )}
    </CollapsibleBase.Indicator>
  );
}

const CollapsibleTrigger = CollapsibleBase.Trigger;
const CollapsibleContent = CollapsibleBase.Content;

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleIndicator,
  CollapsibleContent,
  CollapsibleBase,
};

export { collapsibleVariants, type CollapsibleVariants } from "@ark-preset/core";
