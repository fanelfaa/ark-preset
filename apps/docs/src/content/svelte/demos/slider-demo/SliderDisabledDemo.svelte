<script lang="ts">
  import { Slider, SliderLabel, SliderControl, SliderThumb } from "@ark-preset/svelte";
</script>

<Slider defaultValue={[50]} disabled>
  <SliderLabel>Disabled Slider</SliderLabel>
  <SliderControl>
    <SliderThumb index={0} />
  </SliderControl>
</Slider>
