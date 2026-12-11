<script lang="ts">
  import { Slider, type SliderRootProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null),
    value = $bindable(), class: className, children, ...rest }: SliderRootProps = $props();

  const styles = sliderVariants();
</script>

<Slider.Root bind:ref
  bind:value class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Root>
