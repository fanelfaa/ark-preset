import { SliderHiddenInput } from "@ark-ui/vue/slider";
import SliderRoot from "./slider-root.base.vue";
import SliderRootProvider from "./slider-root-provider.base.vue";
import SliderLabel from "./slider-label.base.vue";
import SliderValueText from "./slider-value-text.base.vue";
import SliderControl from "./slider-control.base.vue";
import SliderTrack from "./slider-track.base.vue";
import SliderRange from "./slider-range.base.vue";
import SliderThumb from "./slider-thumb.base.vue";
import SliderDraggingIndicator from "./slider-dragging-indicator.base.vue";
import SliderMarkerGroup from "./slider-marker-group.base.vue";
import SliderMarker from "./slider-marker.base.vue";

export const SliderBase = {
  Root: SliderRoot,
  RootProvider: SliderRootProvider,
  Label: SliderLabel,
  ValueText: SliderValueText,
  Control: SliderControl,
  Track: SliderTrack,
  Range: SliderRange,
  Thumb: SliderThumb,
  HiddenInput: SliderHiddenInput,
  DraggingIndicator: SliderDraggingIndicator,
  MarkerGroup: SliderMarkerGroup,
  Marker: SliderMarker,
};
