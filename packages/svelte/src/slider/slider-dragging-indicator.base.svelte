<script lang="ts">
  import { Slider, type SliderDraggingIndicatorProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderDraggingIndicatorProps = $props();

  const styles = sliderVariants();
</script>

<Slider.DraggingIndicator bind:ref class={styles.draggingIndicator({ class: className as ClassValue })} {...rest} {children} />
