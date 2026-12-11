<script lang="ts">
  import { ColorPicker, type ColorPickerViewProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerViewProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.View bind:ref class={styles.view({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.View>
