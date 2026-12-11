<script lang="ts">
  import { Slider, type SliderRootProviderProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    value,
    class: className,
    children,
    ...rest
  }: SliderRootProviderProps = $props();

  const styles = sliderVariants();
</script>

<Slider.RootProvider bind:ref {value} class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.RootProvider>
