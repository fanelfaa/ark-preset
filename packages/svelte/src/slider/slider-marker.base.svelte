<script lang="ts">
  import { Slider, type SliderMarkerProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderMarkerProps = $props();

  const styles = sliderVariants();
</script>

<Slider.Marker bind:ref class={styles.marker({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Marker>
