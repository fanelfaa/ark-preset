<script lang="ts">
  import { ColorPicker, type ColorPickerControlProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerControlProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Control>
