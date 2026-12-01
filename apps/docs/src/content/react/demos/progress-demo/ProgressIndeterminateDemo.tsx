/** @jsxImportSource react */
import { Progress, ProgressLabel, ProgressTrack } from "@ark-preset/react";

export default function ProgressIndeterminateDemo() {
  return (
    <Progress value={null}>
      <ProgressLabel>Loading...</ProgressLabel>
      <ProgressTrack />
    </Progress>
  );
}
