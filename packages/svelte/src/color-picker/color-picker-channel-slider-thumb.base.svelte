<script lang="ts">
  import { ColorPicker, type ColorPickerChannelSliderThumbProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerChannelSliderThumbProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.ChannelSliderThumb bind:ref class={styles.channelSliderThumb({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.ChannelSliderThumb>
