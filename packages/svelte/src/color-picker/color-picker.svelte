<script lang="ts">
  import { Portal } from "@ark-ui/svelte/portal";
  import type { ColorPickerRootProps } from "@ark-ui/svelte/color-picker";
  import { ColorPickerBase } from "./color-picker.base";
  import ColorPickerPickerContent from "./color-picker-picker-content.svelte";

  interface Props extends ColorPickerRootProps {
    label?: string;
    presets?: string[];
    inline?: boolean;
  }

  let {
    ref = $bindable(null),
    open = $bindable(),
    value = $bindable(),
    format = $bindable(),
    label,
    presets,
    inline,
    children,
    ...rest
  }: Props = $props();
</script>

<ColorPickerBase.Root bind:ref bind:open bind:value bind:format {...rest}>
  {#if label}
    <ColorPickerBase.Label>{label}</ColorPickerBase.Label>
  {/if}
  <ColorPickerBase.Control>
    <ColorPickerBase.ChannelInput channel="hex" />
    <ColorPickerBase.Trigger>
      <ColorPickerBase.TransparencyGrid />
      <ColorPickerBase.ValueSwatch />
    </ColorPickerBase.Trigger>
  </ColorPickerBase.Control>
  {#if inline}
    <ColorPickerPickerContent {presets}>{@render children?.()}</ColorPickerPickerContent>
  {:else}
    <Portal>
      <ColorPickerBase.Positioner>
        <ColorPickerPickerContent {presets}>{@render children?.()}</ColorPickerPickerContent>
      </ColorPickerBase.Positioner>
    </Portal>
  {/if}
  <ColorPickerBase.HiddenInput />
</ColorPickerBase.Root>
