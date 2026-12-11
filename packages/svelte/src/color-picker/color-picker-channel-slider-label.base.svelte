<script lang="ts">
  import { ColorPicker, type ColorPickerChannelSliderLabelProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerChannelSliderLabelProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.ChannelSliderLabel bind:ref class={styles.channelSliderLabel({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.ChannelSliderLabel>
