<script lang="ts">
  import { ColorPicker, type ColorPickerSwatchGroupProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerSwatchGroupProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.SwatchGroup bind:ref class={styles.swatchGroup({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.SwatchGroup>
