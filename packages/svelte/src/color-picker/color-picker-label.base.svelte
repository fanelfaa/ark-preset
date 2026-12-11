<script lang="ts">
  import { ColorPicker, type ColorPickerLabelProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerLabelProps = $props();
</script>

<ColorPicker.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.Label>
