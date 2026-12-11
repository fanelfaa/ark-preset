<script lang="ts">
  import { Slider, type SliderValueTextProps } from "@ark-ui/svelte/slider";
  import type { ClassValue } from "tailwind-variants";
  import { sliderVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SliderValueTextProps = $props();

  const styles = sliderVariants();
</script>

<Slider.ValueText bind:ref class={styles.valueText({ class: className as ClassValue })} {...rest} {children} />
