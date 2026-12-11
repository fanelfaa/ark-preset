<script lang="ts">
  import { ColorPicker, type ColorPickerAreaProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerAreaProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.Area bind:ref class={styles.area({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Area>
