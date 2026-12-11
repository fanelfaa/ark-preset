<script lang="ts">
  import { ColorPicker, type ColorPickerRootProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), open = $bindable(), value = $bindable(), format = $bindable(), class: className, children, ...rest }: ColorPickerRootProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.Root bind:ref bind:open bind:value bind:format class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Root>
