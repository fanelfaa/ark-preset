<script lang="ts">
  import { ColorPicker, type ColorPickerSwatchProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerSwatchProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.Swatch bind:ref class={styles.swatch({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Swatch>
