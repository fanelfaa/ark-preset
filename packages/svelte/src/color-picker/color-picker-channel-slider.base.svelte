<script lang="ts">
  import { ColorPicker, type ColorPickerChannelSliderProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerChannelSliderProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.ChannelSlider bind:ref class={styles.channelSlider({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.ChannelSlider>
