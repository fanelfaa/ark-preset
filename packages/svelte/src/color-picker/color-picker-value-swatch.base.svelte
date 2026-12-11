<script lang="ts">
  import { ColorPicker, type ColorPickerValueSwatchProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerValueSwatchProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.ValueSwatch bind:ref class={styles.valueSwatch({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.ValueSwatch>
