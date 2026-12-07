<script setup lang="ts">
import { computed } from "vue";
import { parseColor } from "@ark-ui/vue/color-picker";
import { ColorPickerBase } from "./color-picker.base";

const props = defineProps<{ presets?: string[] }>();

const presetColors = computed(() => props.presets?.map((c) => parseColor(c)));
</script>

<template>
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
    <ColorPickerBase.SwatchGroup v-if="presetColors && presetColors.length > 0">
      <ColorPickerBase.SwatchTrigger v-for="(color, i) in presetColors" :key="i" :value="color">
        <ColorPickerBase.Swatch :value="color">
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
    </ColorPickerBase.SwatchGroup>
    <slot />
  </ColorPickerBase.Content>
</template>
