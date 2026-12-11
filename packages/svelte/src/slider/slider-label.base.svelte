<script lang="ts">
  import { Slider, type SliderLabelProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderLabelProps = $props();
</script>

<Slider.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Slider.Label>
