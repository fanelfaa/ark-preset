<script lang="ts">
  import { Slider, type SliderMarkerGroupProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderMarkerGroupProps = $props();

  const styles = sliderVariants();
</script>

<Slider.MarkerGroup bind:ref class={styles.markerGroup({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.MarkerGroup>
