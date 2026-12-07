<script setup lang="ts">
import { ColorPicker } from "@ark-preset/vue";
import { parseColor } from "@ark-ui/vue/color-picker";

const defaultValue = parseColor("#eb5e41");
</script>

<template>
  <div>
    <ColorPicker
      inline
      label="Inline Color Picker"
      :default-value="defaultValue"
      :presets="['#ff0000', '#00ff00', '#0000ff']"
    />
  </div>
</template>
