<script lang="ts">
  import { ColorPicker, type ColorPickerChannelSliderTrackProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerChannelSliderTrackProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.ChannelSliderTrack bind:ref class={styles.channelSliderTrack({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.ChannelSliderTrack>
