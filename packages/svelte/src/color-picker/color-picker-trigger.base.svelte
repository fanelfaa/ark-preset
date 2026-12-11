<script lang="ts">
  import { ColorPicker, type ColorPickerTriggerProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerTriggerProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.Trigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Trigger>
