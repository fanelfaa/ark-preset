<script lang="ts">
  import { ColorPicker, type ColorPickerAreaThumbProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerAreaThumbProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.AreaThumb bind:ref class={styles.areaThumb({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.AreaThumb>
