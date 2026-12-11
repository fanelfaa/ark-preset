<script lang="ts">
  import { ColorPicker, type ColorPickerChannelInputProps } from "@ark-ui/svelte/color-picker";
  import type { ClassValue } from "tailwind-variants";
  import { colorPickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ColorPickerChannelInputProps = $props();

  const styles = colorPickerVariants();
</script>

<ColorPicker.ChannelInput bind:ref class={styles.channelInput({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ColorPicker.ChannelInput>
