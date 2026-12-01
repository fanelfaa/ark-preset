"use client";

import { Slider as ArkSlider } from "@ark-ui/react/slider";
import { sliderVariants, type SliderVariants } from "@ark-preset/core";
import { Slider as SliderBase } from "./slider.base";

const Slider = SliderBase.Root;
const SliderRootProvider = SliderBase.RootProvider;
const SliderLabel = SliderBase.Label;
const SliderValueText = SliderBase.ValueText;

function SliderControl({ children, ...props }: ArkSlider.ControlProps) {
  return (
    <SliderBase.Control {...props}>
      <SliderBase.Track>
        <SliderBase.Range />
      </SliderBase.Track>
      {children}
    </SliderBase.Control>
  );
}

function SliderThumb({ children, index, ...props }: ArkSlider.ThumbProps) {
  return (
    <SliderBase.Thumb index={index} {...props}>
      {children}
      <SliderBase.HiddenInput />
    </SliderBase.Thumb>
  );
}

const SliderMarker = SliderBase.Marker;
const SliderMarkerGroup = SliderBase.MarkerGroup;
const SliderDraggingIndicator = SliderBase.DraggingIndicator;

export {
  Slider,
  SliderRootProvider,
  SliderLabel,
  SliderValueText,
  SliderControl,
  SliderThumb,
  SliderMarker,
  SliderMarkerGroup,
  SliderDraggingIndicator,
  SliderBase,
  sliderVariants,
  type SliderVariants,
};
