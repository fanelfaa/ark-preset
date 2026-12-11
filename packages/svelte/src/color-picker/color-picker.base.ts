import { ColorPicker } from "@ark-ui/svelte/color-picker";
import ColorPickerRoot from "./color-picker-root.base.svelte";
import ColorPickerLabel from "./color-picker-label.base.svelte";
import ColorPickerControl from "./color-picker-control.base.svelte";
import ColorPickerTrigger from "./color-picker-trigger.base.svelte";
import ColorPickerContent from "./color-picker-content.base.svelte";
import ColorPickerArea from "./color-picker-area.base.svelte";
import ColorPickerAreaBackground from "./color-picker-area-background.base.svelte";
import ColorPickerAreaThumb from "./color-picker-area-thumb.base.svelte";
import ColorPickerChannelSlider from "./color-picker-channel-slider.base.svelte";
import ColorPickerChannelSliderTrack from "./color-picker-channel-slider-track.base.svelte";
import ColorPickerChannelSliderThumb from "./color-picker-channel-slider-thumb.base.svelte";
import ColorPickerChannelSliderLabel from "./color-picker-channel-slider-label.base.svelte";
import ColorPickerChannelInput from "./color-picker-channel-input.base.svelte";
import ColorPickerValueSwatch from "./color-picker-value-swatch.base.svelte";
import ColorPickerEyeDropperTrigger from "./color-picker-eye-dropper-trigger.base.svelte";
import ColorPickerSwatchGroup from "./color-picker-swatch-group.base.svelte";
import ColorPickerSwatch from "./color-picker-swatch.base.svelte";
import ColorPickerSwatchIndicator from "./color-picker-swatch-indicator.base.svelte";
import ColorPickerSwatchTrigger from "./color-picker-swatch-trigger.base.svelte";
import ColorPickerTransparencyGrid from "./color-picker-transparency-grid.base.svelte";
import ColorPickerView from "./color-picker-view.base.svelte";

export const ColorPickerBase = {
  Root: ColorPickerRoot,
  Label: ColorPickerLabel,
  Control: ColorPickerControl,
  Trigger: ColorPickerTrigger,
  Content: ColorPickerContent,
  Area: ColorPickerArea,
  AreaBackground: ColorPickerAreaBackground,
  AreaThumb: ColorPickerAreaThumb,
  ChannelSlider: ColorPickerChannelSlider,
  ChannelSliderTrack: ColorPickerChannelSliderTrack,
  ChannelSliderThumb: ColorPickerChannelSliderThumb,
  ChannelSliderLabel: ColorPickerChannelSliderLabel,
  ChannelInput: ColorPickerChannelInput,
  ValueSwatch: ColorPickerValueSwatch,
  EyeDropperTrigger: ColorPickerEyeDropperTrigger,
  SwatchGroup: ColorPickerSwatchGroup,
  Swatch: ColorPickerSwatch,
  SwatchIndicator: ColorPickerSwatchIndicator,
  SwatchTrigger: ColorPickerSwatchTrigger,
  TransparencyGrid: ColorPickerTransparencyGrid,
  View: ColorPickerView,
  RootProvider: ColorPicker.RootProvider,
  HiddenInput: ColorPicker.HiddenInput,
  Positioner: ColorPicker.Positioner,
  ChannelSliderValueText: ColorPicker.ChannelSliderValueText,
  ValueText: ColorPicker.ValueText,
  Context: ColorPicker.Context,
};
