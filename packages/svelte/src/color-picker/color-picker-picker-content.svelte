<script lang="ts">
  import type { Snippet } from "svelte";
  import { parseColor } from "@ark-ui/svelte/color-picker";
  import { ColorPickerBase } from "./color-picker.base";

  let { presets, children }: { presets?: string[]; children?: Snippet } = $props();

  const presetColors = $derived(presets?.map((c) => parseColor(c)));
</script>

<ColorPickerBase.Content>
  <ColorPickerBase.Area>
    <ColorPickerBase.AreaBackground />
    <ColorPickerBase.AreaThumb />
  </ColorPickerBase.Area>
  <ColorPickerBase.ChannelSlider channel="hue">
    <ColorPickerBase.ChannelSliderTrack />
    <ColorPickerBase.ChannelSliderThumb />
  </ColorPickerBase.ChannelSlider>
  <ColorPickerBase.ChannelInput channel="hex" />
  {#if presetColors && presetColors.length > 0}
    <ColorPickerBase.SwatchGroup>
      {#each presetColors as color, i (i)}
        <ColorPickerBase.SwatchTrigger value={color}>
          <ColorPickerBase.Swatch value={color}>
            <ColorPickerBase.SwatchIndicator>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-4"
              >
                <path d="M20 6L9 17l-5-5" />
                <title>Check</title>
              </svg>
            </ColorPickerBase.SwatchIndicator>
          </ColorPickerBase.Swatch>
        </ColorPickerBase.SwatchTrigger>
      {/each}
    </ColorPickerBase.SwatchGroup>
  {/if}
  {@render children?.()}
</ColorPickerBase.Content>
