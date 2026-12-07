<script setup lang="ts">
import { onMounted, ref } from "vue";
import type { ColorPickerRootProps } from "@ark-ui/vue/color-picker";
import { ColorPickerBase } from "./color-picker.base";
import ColorPickerPickerContent from "./color-picker-picker-content.vue";

export interface Props extends /* @vue-ignore */ ColorPickerRootProps {
  label?: string;
  presets?: string[];
  inline?: boolean;
}
defineProps<Props>();

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <ColorPickerBase.Root>
    <ColorPickerBase.Label v-if="label">{{ label }}</ColorPickerBase.Label>
    <ColorPickerBase.Control>
      <ColorPickerBase.ChannelInput channel="hex" />
      <ColorPickerBase.Trigger>
        <ColorPickerBase.TransparencyGrid />
        <ColorPickerBase.ValueSwatch />
      </ColorPickerBase.Trigger>
    </ColorPickerBase.Control>
    <ColorPickerPickerContent v-if="inline" :presets="presets"><slot /></ColorPickerPickerContent>
    <Teleport v-else-if="mounted" to="body">
      <ColorPickerBase.Positioner>
        <ColorPickerPickerContent :presets="presets"><slot /></ColorPickerPickerContent>
      </ColorPickerBase.Positioner>
    </Teleport>
    <ColorPickerBase.HiddenInput />
  </ColorPickerBase.Root>
</template>
