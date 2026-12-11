<script lang="ts">
  import type { SliderControlProps } from "@ark-ui/svelte/slider";
  import { SliderBase } from "./slider.base";

  let { ref = $bindable(null), children, ...rest }: SliderControlProps = $props();
</script>

<SliderBase.Control bind:ref {...rest}>
  <SliderBase.Track>
    <SliderBase.Range />
  </SliderBase.Track>
  {@render children?.()}
</SliderBase.Control>
