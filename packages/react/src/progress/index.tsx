"use client";

import type { ComponentProps } from "react";
import { Progress as ArkProgress } from "@ark-ui/react/progress";
import { progressVariants, type ProgressVariants } from "@ark-preset/core";
import { Progress as ProgressBase } from "./progress.base";

const Progress = ProgressBase.Root;
const ProgressRootProvider = ProgressBase.RootProvider;
const ProgressLabel = ProgressBase.Label;
const ProgressValueText = ProgressBase.ValueText;

function ProgressTrack({ children, ...props }: ComponentProps<typeof ArkProgress.Track>) {
  return (
    <ProgressBase.Track {...props}>
      <ProgressBase.Range />
      {children}
    </ProgressBase.Track>
  );
}

export {
  Progress,
  ProgressRootProvider,
  ProgressLabel,
  ProgressTrack,
  ProgressValueText,
  ProgressBase,
  progressVariants,
  type ProgressVariants,
};
