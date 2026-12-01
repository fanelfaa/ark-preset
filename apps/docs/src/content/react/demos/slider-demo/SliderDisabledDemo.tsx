/** @jsxImportSource react */
import { Slider, SliderLabel, SliderControl, SliderThumb } from "@ark-preset/react";

export default function SliderDisabledDemo() {
  return (
    <Slider defaultValue={[50]} disabled>
      <SliderLabel>Disabled Slider</SliderLabel>
      <SliderControl>
        <SliderThumb index={0} />
      </SliderControl>
    </Slider>
  );
}
