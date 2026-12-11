<script lang="ts">
  import { ColorPicker, type ColorPickerContentProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerContentProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Content>
