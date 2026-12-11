<script lang="ts">
  import { ColorPicker, type ColorPickerSwatchTriggerProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerSwatchTriggerProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.SwatchTrigger bind:ref class={styles.swatch({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.SwatchTrigger>
