<script lang="ts">
  import { Slider, type SliderRangeProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderRangeProps = $props();

  const styles = sliderVariants();
</script>

<Slider.Range bind:ref class={styles.range({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Range>
