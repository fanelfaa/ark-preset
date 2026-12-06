"use client";

import type { ComponentProps } from "react";
import { Progress as ArkProgress } from "@ark-ui/react/progress";
import { progressVariants, labelVariants } from "@ark-preset/core";

const styles = progressVariants();

function Root({ className, ...props }: ComponentProps<typeof ArkProgress.Root>) {
  return <ArkProgress.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ComponentProps<typeof ArkProgress.RootProvider>) {
  return <ArkProgress.RootProvider className={styles.root({ className })} {...props} />;
}

function Label({ className, ...props }: ComponentProps<typeof ArkProgress.Label>) {
  return <ArkProgress.Label className={labelVariants({ className })} {...props} />;
}

function Track({ className, ...props }: ComponentProps<typeof ArkProgress.Track>) {
  return <ArkProgress.Track className={styles.track({ className })} {...props} />;
}

function Range({ className, ...props }: ComponentProps<typeof ArkProgress.Range>) {
  return <ArkProgress.Range className={styles.range({ className })} {...props} />;
}

function ValueText({ className, ...props }: ComponentProps<typeof ArkProgress.ValueText>) {
  return <ArkProgress.ValueText className={styles.valueText({ className })} {...props} />;
}

function View({ className, ...props }: ComponentProps<typeof ArkProgress.View>) {
  return <ArkProgress.View className={styles.view({ className })} {...props} />;
}

export const Progress = {
  Root,
  RootProvider,
  Label,
  Track,
  Range,
  ValueText,
  View,
  Circle: ArkProgress.Circle,
  CircleRange: ArkProgress.CircleRange,
  CircleTrack: ArkProgress.CircleTrack,
};
