import { Progress } from "@ark-ui/svelte/progress";
import ProgressRoot from "./progress-root.base.svelte";
import ProgressRootProvider from "./progress-root-provider.base.svelte";
import ProgressLabel from "./progress-label.base.svelte";
import ProgressTrack from "./progress-track.base.svelte";
import ProgressRange from "./progress-range.base.svelte";
import ProgressValueText from "./progress-value-text.base.svelte";
import ProgressView from "./progress-view.base.svelte";

export const ProgressBase = {
  Root: ProgressRoot,
  RootProvider: ProgressRootProvider,
  Label: ProgressLabel,
  Track: ProgressTrack,
  Range: ProgressRange,
  ValueText: ProgressValueText,
  View: ProgressView,
  Circle: Progress.Circle,
  CircleRange: Progress.CircleRange,
  CircleTrack: Progress.CircleTrack,
};
