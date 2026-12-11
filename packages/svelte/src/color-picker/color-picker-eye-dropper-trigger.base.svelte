<script lang="ts">
  import { ColorPicker, type ColorPickerEyeDropperTriggerProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerEyeDropperTriggerProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.EyeDropperTrigger bind:ref class={styles.eyeDropperTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.EyeDropperTrigger>
