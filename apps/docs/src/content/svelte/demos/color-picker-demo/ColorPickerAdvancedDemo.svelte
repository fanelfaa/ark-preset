<script lang="ts">
  import { parseColor } from "@ark-ui/svelte/color-picker";
  import { Portal } from "@ark-ui/svelte/portal";
  import { ColorPickerBase } from "@ark-preset/svelte";

  const defaultValue = parseColor("#eb5e41");
</script>

<ColorPickerBase.Root {defaultValue}>
  <ColorPickerBase.Label>Custom Color Picker</ColorPickerBase.Label>
  <ColorPickerBase.Control>
    <!-- Custom trigger setup -->
    <ColorPickerBase.Trigger>
      <ColorPickerBase.TransparencyGrid />
      <ColorPickerBase.ValueSwatch />
    </ColorPickerBase.Trigger>
    <ColorPickerBase.ChannelInput channel="hex" />
  </ColorPickerBase.Control>

  <Portal>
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
  </Portal>

  <ColorPickerBase.HiddenInput />
</ColorPickerBase.Root>
