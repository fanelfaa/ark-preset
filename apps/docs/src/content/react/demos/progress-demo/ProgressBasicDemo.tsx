/** @jsxImportSource react */
import { Progress, ProgressLabel, ProgressTrack, ProgressValueText } from "@ark-preset/react";

export default function ProgressBasicDemo() {
  return (
    <Progress value={65} className="space-y-2">
      <ProgressLabel>Loading</ProgressLabel>
      <ProgressTrack />
      <ProgressValueText />
    </Progress>
  );
}
