/** @jsxImportSource react */
import { useSlider } from "@ark-ui/react/slider";
import {
  SliderRootProvider,
  SliderLabel,
  SliderValueText,
  SliderControl,
  SliderThumb,
} from "@ark-preset/react";

export default function SliderRootProviderDemo() {
  const slider = useSlider({ defaultValue: [50], min: 0, max: 100 });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(slider.value)}
      </output>

      <SliderRootProvider value={slider}>
        <div className="flex items-center justify-between gap-4">
          <SliderLabel>Volume</SliderLabel>
          <SliderValueText />
        </div>
        <SliderControl>
          <SliderThumb index={0} />
        </SliderControl>
      </SliderRootProvider>
    </div>
  );
}
