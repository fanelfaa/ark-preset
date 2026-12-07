import { ProgressCircle, ProgressCircleRange, ProgressCircleTrack } from "@ark-ui/vue/progress";
import ProgressRoot from "./progress-root.base.vue";
import ProgressRootProvider from "./progress-root-provider.base.vue";
import ProgressLabel from "./progress-label.base.vue";
import ProgressTrack from "./progress-track.base.vue";
import ProgressRange from "./progress-range.base.vue";
import ProgressValueText from "./progress-value-text.base.vue";
import ProgressView from "./progress-view.base.vue";

export const ProgressBase = {
  Root: ProgressRoot,
  RootProvider: ProgressRootProvider,
  Label: ProgressLabel,
  Track: ProgressTrack,
  Range: ProgressRange,
  ValueText: ProgressValueText,
  View: ProgressView,
  Circle: ProgressCircle,
  CircleRange: ProgressCircleRange,
  CircleTrack: ProgressCircleTrack,
};
