<script lang="ts">
  import {
    Slider,
    SliderLabel,
    SliderValueText,
    SliderControl,
    SliderThumb,
  } from "@ark-preset/svelte";
</script>

<Slider defaultValue={[50]} min={0} max={100}>
  <div class="flex items-center justify-between gap-4">
    <SliderLabel>Volume</SliderLabel>
    <SliderValueText />
  </div>
  <SliderControl>
    <SliderThumb index={0} />
  </SliderControl>
</Slider>
