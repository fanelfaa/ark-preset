import { Slider } from "@ark-ui/svelte/slider";
import SliderRoot from "./slider-root.base.svelte";
import SliderRootProvider from "./slider-root-provider.base.svelte";
import SliderLabel from "./slider-label.base.svelte";
import SliderValueText from "./slider-value-text.base.svelte";
import SliderControl from "./slider-control.base.svelte";
import SliderTrack from "./slider-track.base.svelte";
import SliderRange from "./slider-range.base.svelte";
import SliderThumb from "./slider-thumb.base.svelte";
import SliderDraggingIndicator from "./slider-dragging-indicator.base.svelte";
import SliderMarkerGroup from "./slider-marker-group.base.svelte";
import SliderMarker from "./slider-marker.base.svelte";

export const SliderBase = {
  Root: SliderRoot,
  RootProvider: SliderRootProvider,
  Label: SliderLabel,
  ValueText: SliderValueText,
  Control: SliderControl,
  Track: SliderTrack,
  Range: SliderRange,
  Thumb: SliderThumb,
  HiddenInput: Slider.HiddenInput,
  DraggingIndicator: SliderDraggingIndicator,
  MarkerGroup: SliderMarkerGroup,
  Marker: SliderMarker,
};
