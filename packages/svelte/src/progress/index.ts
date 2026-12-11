import { ProgressBase } from "./progress.base";

const Progress = ProgressBase.Root;
const ProgressRootProvider = ProgressBase.RootProvider;
const ProgressLabel = ProgressBase.Label;
const ProgressValueText = ProgressBase.ValueText;

export { default as ProgressTrack } from "./progress-track.svelte";
export { Progress, ProgressRootProvider, ProgressLabel, ProgressValueText, ProgressBase };
export { progressVariants, type ProgressVariants } from "@ark-preset/core";
