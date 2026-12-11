<script lang="ts">
  import { Slider, type SliderTrackProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderTrackProps = $props();

  const styles = sliderVariants();
</script>

<Slider.Track bind:ref class={styles.track({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Track>
