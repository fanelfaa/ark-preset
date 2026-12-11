<script lang="ts">
  import { ColorPicker, type ColorPickerAreaBackgroundProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerAreaBackgroundProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.AreaBackground bind:ref class={styles.areaBackground({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.AreaBackground>
