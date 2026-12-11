<script lang="ts">
  import { ColorPicker, type ColorPickerSwatchIndicatorProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerSwatchIndicatorProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.SwatchIndicator bind:ref class={styles.swatchIndicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.SwatchIndicator>
