"use client";

import type { ComponentProps } from "react";
import { ColorPicker as ArkColorPicker } from "@ark-ui/react/color-picker";
import { colorPickerVariants, labelVariants } from "@ark-preset/core";

const styles = colorPickerVariants();

function Root({ className, ...props }: ComponentProps<typeof ArkColorPicker.Root>) {
  return <ArkColorPicker.Root className={styles.root({ className })} {...props} />;
}

const RootProvider = ArkColorPicker.RootProvider;

function Label({ className, ...props }: ComponentProps<typeof ArkColorPicker.Label>) {
  return <ArkColorPicker.Label className={labelVariants({ className })} {...props} />;
}

function Control({ className, ...props }: ComponentProps<typeof ArkColorPicker.Control>) {
  return <ArkColorPicker.Control className={styles.control({ className })} {...props} />;
}

function Trigger({ className, ...props }: ComponentProps<typeof ArkColorPicker.Trigger>) {
  return <ArkColorPicker.Trigger className={styles.trigger({ className })} {...props} />;
}

const HiddenInput = ArkColorPicker.HiddenInput;
const Positioner = ArkColorPicker.Positioner;

function Content({ className, ...props }: ComponentProps<typeof ArkColorPicker.Content>) {
  return <ArkColorPicker.Content className={styles.content({ className })} {...props} />;
}

function Area({ className, ...props }: ComponentProps<typeof ArkColorPicker.Area>) {
  return <ArkColorPicker.Area className={styles.area({ className })} {...props} />;
}

function AreaBackground({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.AreaBackground>) {
  return (
    <ArkColorPicker.AreaBackground className={styles.areaBackground({ className })} {...props} />
  );
}

function AreaThumb({ className, ...props }: ComponentProps<typeof ArkColorPicker.AreaThumb>) {
  return <ArkColorPicker.AreaThumb className={styles.areaThumb({ className })} {...props} />;
}

function ChannelSlider({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.ChannelSlider>) {
  return (
    <ArkColorPicker.ChannelSlider className={styles.channelSlider({ className })} {...props} />
  );
}

function ChannelSliderTrack({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.ChannelSliderTrack>) {
  return (
    <ArkColorPicker.ChannelSliderTrack
      className={styles.channelSliderTrack({ className })}
      {...props}
    />
  );
}

function ChannelSliderThumb({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.ChannelSliderThumb>) {
  return (
    <ArkColorPicker.ChannelSliderThumb
      className={styles.channelSliderThumb({ className })}
      {...props}
    />
  );
}

function ChannelSliderLabel({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.ChannelSliderLabel>) {
  return (
    <ArkColorPicker.ChannelSliderLabel
      className={styles.channelSliderLabel({ className })}
      {...props}
    />
  );
}

const ChannelSliderValueText = ArkColorPicker.ChannelSliderValueText;

function ChannelInput({ className, ...props }: ComponentProps<typeof ArkColorPicker.ChannelInput>) {
  return <ArkColorPicker.ChannelInput className={styles.channelInput({ className })} {...props} />;
}

function ValueSwatch({ className, ...props }: ComponentProps<typeof ArkColorPicker.ValueSwatch>) {
  return <ArkColorPicker.ValueSwatch className={styles.valueSwatch({ className })} {...props} />;
}

const ValueText = ArkColorPicker.ValueText;

function EyeDropperTrigger({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.EyeDropperTrigger>) {
  return (
    <ArkColorPicker.EyeDropperTrigger
      className={styles.eyeDropperTrigger({ className })}
      {...props}
    />
  );
}

function SwatchGroup({ className, ...props }: ComponentProps<typeof ArkColorPicker.SwatchGroup>) {
  return <ArkColorPicker.SwatchGroup className={styles.swatchGroup({ className })} {...props} />;
}

function Swatch({ className, ...props }: ComponentProps<typeof ArkColorPicker.Swatch>) {
  return <ArkColorPicker.Swatch className={styles.swatch({ className })} {...props} />;
}

function SwatchIndicator({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.SwatchIndicator>) {
  return (
    <ArkColorPicker.SwatchIndicator className={styles.swatchIndicator({ className })} {...props} />
  );
}

function SwatchTrigger({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.SwatchTrigger>) {
  return <ArkColorPicker.SwatchTrigger className={styles.swatch({ className })} {...props} />;
}

function TransparencyGrid({
  className,
  ...props
}: ComponentProps<typeof ArkColorPicker.TransparencyGrid>) {
  return (
    <ArkColorPicker.TransparencyGrid
      className={styles.transparencyGrid({ className })}
      {...props}
    />
  );
}

function View({ className, ...props }: ComponentProps<typeof ArkColorPicker.View>) {
  return <ArkColorPicker.View className={styles.view({ className })} {...props} />;
}

const Context = ArkColorPicker.Context;

export const ColorPicker = {
  Root,
  RootProvider,
  Label,
  Control,
  Trigger,
  HiddenInput,
  Positioner,
  Content,
  Area,
  AreaBackground,
  AreaThumb,
  ChannelSlider,
  ChannelSliderTrack,
  ChannelSliderThumb,
  ChannelSliderLabel,
  ChannelSliderValueText,
  ChannelInput,
  ValueSwatch,
  ValueText,
  EyeDropperTrigger,
  SwatchGroup,
  Swatch,
  SwatchIndicator,
  SwatchTrigger,
  TransparencyGrid,
  View,
  Context,
};
