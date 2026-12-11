<script lang="ts">
  import { Slider, type SliderThumbProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderThumbProps = $props();

  const styles = sliderVariants();
</script>

<Slider.Thumb bind:ref class={styles.thumb({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Thumb>
