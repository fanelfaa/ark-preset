import { SliderBase } from "./slider.base";

const Slider = SliderBase.Root;
const SliderRootProvider = SliderBase.RootProvider;
const SliderLabel = SliderBase.Label;
const SliderValueText = SliderBase.ValueText;
const SliderMarker = SliderBase.Marker;
const SliderMarkerGroup = SliderBase.MarkerGroup;
const SliderDraggingIndicator = SliderBase.DraggingIndicator;

export { default as SliderControl } from "./slider-control.svelte";
export { default as SliderThumb } from "./slider-thumb.svelte";
export {
  Slider,
  SliderRootProvider,
  SliderLabel,
  SliderValueText,
  SliderMarker,
  SliderMarkerGroup,
  SliderDraggingIndicator,
  SliderBase,
};
export { sliderVariants, type SliderVariants } from "@ark-preset/core";
