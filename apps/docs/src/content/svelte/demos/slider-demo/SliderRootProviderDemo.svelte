<script lang="ts">
  import { useSlider } from "@ark-ui/svelte/slider";
  import {
    SliderRootProvider,
    SliderLabel,
    SliderValueText,
    SliderControl,
    SliderThumb,
  } from "@ark-preset/svelte";

  const id = $props.id();

  const slider = useSlider({ id, defaultValue: [50], min: 0, max: 100 });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Value: {JSON.stringify(slider().value)}
  </output>

  <SliderRootProvider value={slider}>
    <div class="flex items-center justify-between gap-4">
      <SliderLabel>Volume</SliderLabel>
      <SliderValueText />
    </div>
    <SliderControl>
      <SliderThumb index={0} />
    </SliderControl>
  </SliderRootProvider>
</div>
