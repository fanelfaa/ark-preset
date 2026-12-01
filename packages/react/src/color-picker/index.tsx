"use client";

import type { ComponentProps } from "react";
import { ColorPicker as ArkColorPicker, parseColor } from "@ark-ui/react/color-picker";
import { Portal } from "@ark-ui/react/portal";
import { ColorPicker as ColorPickerBase } from "./color-picker.base";

function CheckIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      {...props}
    >
      <path d="M20 6L9 17l-5-5" />
      <title>Check</title>
    </svg>
  );
}

type PickerContentProps = {
  presets?: string[];
  children?: React.ReactNode;
};

function PickerContent({ presets, children }: PickerContentProps) {
  const presetColors = presets?.map((c) => parseColor(c));
  return (
    <ColorPickerBase.Content>
      <ColorPickerBase.Area>
        <ColorPickerBase.AreaBackground />
        <ColorPickerBase.AreaThumb />
      </ColorPickerBase.Area>
      <ColorPickerBase.ChannelSlider channel="hue">
        <ColorPickerBase.ChannelSliderTrack />
        <ColorPickerBase.ChannelSliderThumb />
      </ColorPickerBase.ChannelSlider>
      <ColorPickerBase.ChannelInput channel="hex" />
      {presetColors && presetColors.length > 0 && (
        <ColorPickerBase.SwatchGroup>
          {presetColors.map((color, i) => (
            <ColorPickerBase.SwatchTrigger key={i} value={color}>
              <ColorPickerBase.Swatch value={color}>
                <ColorPickerBase.SwatchIndicator>
                  <CheckIcon />
                </ColorPickerBase.SwatchIndicator>
              </ColorPickerBase.Swatch>
            </ColorPickerBase.SwatchTrigger>
          ))}
        </ColorPickerBase.SwatchGroup>
      )}
      {children}
    </ColorPickerBase.Content>
  );
}

type ColorPickerProps = ComponentProps<typeof ArkColorPicker.Root> & {
  label?: string;
  presets?: string[];
  inline?: boolean;
};

function ColorPicker({ className, label, presets, inline, children, ...props }: ColorPickerProps) {
  return (
    <ColorPickerBase.Root className={className} {...props}>
      {label && <ColorPickerBase.Label>{label}</ColorPickerBase.Label>}
      <ColorPickerBase.Control>
        <ColorPickerBase.ChannelInput channel="hex" />
        <ColorPickerBase.Trigger>
          <ColorPickerBase.TransparencyGrid />
          <ColorPickerBase.ValueSwatch />
        </ColorPickerBase.Trigger>
      </ColorPickerBase.Control>
      {inline ? (
        <PickerContent presets={presets}>{children}</PickerContent>
      ) : (
        <Portal>
          <ColorPickerBase.Positioner>
            <PickerContent presets={presets}>{children}</PickerContent>
          </ColorPickerBase.Positioner>
        </Portal>
      )}
      <ColorPickerBase.HiddenInput />
    </ColorPickerBase.Root>
  );
}

export { ColorPicker, ColorPickerBase };

export { colorPickerVariants, type ColorPickerVariants } from "@ark-preset/core";
