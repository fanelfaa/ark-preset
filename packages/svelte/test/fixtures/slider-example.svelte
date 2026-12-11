<script lang="ts">
  import { createRawSnippet } from "svelte";
  import {
    Slider,
    SliderLabel,
    SliderValueText,
    SliderControl,
    SliderThumb,
  } from "../../src/slider";

  const volume = createRawSnippet(() => ({ render: () => `<span>Volume</span>` }));
</script>

<Slider defaultValue={[50]} class="my-slider">
  <SliderLabel>{@render volume()}</SliderLabel>
  <SliderValueText />
  <SliderControl>
    <SliderThumb index={0} />
  </SliderControl>
</Slider>
