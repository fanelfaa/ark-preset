<script setup lang="ts">
import { ref } from "vue";
import { ColorPicker } from "@ark-preset/vue";
import { parseColor } from "@ark-ui/vue/color-picker";

const color = ref(parseColor("#eb5e41"));
</script>

<template>
  <div>
    <ColorPicker v-model="color" label="Color" :presets="['#ff0000', '#00ff00', '#0000ff']" />
    <p class="text-sm text-muted-foreground mt-3">
      Current color: <span class="font-mono text-foreground">{{ color.toString() }}</span>
    </p>
  </div>
</template>
