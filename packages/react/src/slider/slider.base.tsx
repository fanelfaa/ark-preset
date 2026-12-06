"use client";

import { Slider as ArkSlider } from "@ark-ui/react/slider";
import { sliderVariants, labelVariants } from "@ark-preset/core";

const styles = sliderVariants();

function Root({ className, ...props }: ArkSlider.RootProps) {
  return <ArkSlider.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkSlider.RootProviderProps) {
  return <ArkSlider.RootProvider className={styles.root({ className })} {...props} />;
}

function Label({ className, ...props }: ArkSlider.LabelProps) {
  return <ArkSlider.Label className={labelVariants({ className })} {...props} />;
}

function ValueText({ className, ...props }: ArkSlider.ValueTextProps) {
  return <ArkSlider.ValueText className={styles.valueText({ className })} {...props} />;
}

function Control({ className, ...props }: ArkSlider.ControlProps) {
  return <ArkSlider.Control className={styles.control({ className })} {...props} />;
}

function Track({ className, ...props }: ArkSlider.TrackProps) {
  return <ArkSlider.Track className={styles.track({ className })} {...props} />;
}

function Range({ className, ...props }: ArkSlider.RangeProps) {
  return <ArkSlider.Range className={styles.range({ className })} {...props} />;
}

function Thumb({ className, index, ...props }: ArkSlider.ThumbProps) {
  return <ArkSlider.Thumb className={styles.thumb({ className })} index={index} {...props} />;
}

const HiddenInput = ArkSlider.HiddenInput;

function DraggingIndicator({ className, ...props }: ArkSlider.DraggingIndicatorProps) {
  return (
    <ArkSlider.DraggingIndicator className={styles.draggingIndicator({ className })} {...props} />
  );
}

function MarkerGroup({ className, ...props }: ArkSlider.MarkerGroupProps) {
  return <ArkSlider.MarkerGroup className={styles.markerGroup({ className })} {...props} />;
}

function Marker({ className, value, ...props }: ArkSlider.MarkerProps) {
  return <ArkSlider.Marker className={styles.marker({ className })} value={value} {...props} />;
}

export const Slider = {
  Root,
  RootProvider,
  Label,
  ValueText,
  Control,
  Track,
  Range,
  Thumb,
  HiddenInput,
  DraggingIndicator,
  MarkerGroup,
  Marker,
};
