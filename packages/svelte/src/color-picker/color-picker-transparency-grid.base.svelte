<script lang="ts">
  import { ColorPicker, type ColorPickerTransparencyGridProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerTransparencyGridProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.TransparencyGrid bind:ref class={styles.transparencyGrid({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.TransparencyGrid>
