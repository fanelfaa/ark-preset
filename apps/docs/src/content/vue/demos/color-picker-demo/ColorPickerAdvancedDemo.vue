<script setup lang="ts">
import { onMounted, ref } from "vue";
import { parseColor } from "@ark-ui/vue/color-picker";
import { ColorPickerBase } from "@ark-preset/vue";

const defaultValue = parseColor("#eb5e41");

const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <ColorPickerBase.Root :default-value="defaultValue">
    <ColorPickerBase.Label>Custom Color Picker</ColorPickerBase.Label>
    <ColorPickerBase.Control>
      <!-- Custom trigger setup -->
      <ColorPickerBase.Trigger>
        <ColorPickerBase.TransparencyGrid />
        <ColorPickerBase.ValueSwatch />
      </ColorPickerBase.Trigger>
      <ColorPickerBase.ChannelInput channel="hex" />
    </ColorPickerBase.Control>

    <Teleport v-if="mounted" to="body">
      <ColorPickerBase.Positioner>
        <ColorPickerBase.Content>
          <ColorPickerBase.Area>
            <ColorPickerBase.AreaBackground />
            <ColorPickerBase.AreaThumb />
          </ColorPickerBase.Area>

          <div class="flex flex-col gap-3 mt-3">
            <ColorPickerBase.ChannelSlider channel="hue">
              <ColorPickerBase.ChannelSliderTrack />
              <ColorPickerBase.ChannelSliderThumb />
            </ColorPickerBase.ChannelSlider>

            <ColorPickerBase.ChannelSlider channel="alpha">
              <ColorPickerBase.TransparencyGrid />
              <ColorPickerBase.ChannelSliderTrack />
              <ColorPickerBase.ChannelSliderThumb />
            </ColorPickerBase.ChannelSlider>
          </div>
        </ColorPickerBase.Content>
      </ColorPickerBase.Positioner>
    </Teleport>

    <ColorPickerBase.HiddenInput />
  </ColorPickerBase.Root>
</template>
