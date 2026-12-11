<script lang="ts">
  import { Slider, type SliderControlProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderControlProps = $props();

  const styles = sliderVariants();
</script>

<Slider.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Control>
