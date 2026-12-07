<script setup lang="ts">
import { usePinInput } from "@ark-ui/vue/pin-input";
import {
  PinInputRootProvider,
  PinInputControl,
  PinInputInput,
  PinInputLabel,
} from "@ark-preset/vue";

const pinInput = usePinInput();
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">
      Value: {{ JSON.stringify(pinInput.value) }}
    </output>

    <PinInputRootProvider :value="pinInput">
      <PinInputLabel>Code</PinInputLabel>
      <PinInputControl>
        <PinInputInput v-for="id in [0, 1, 2, 3]" :key="id" :index="id" />
      </PinInputControl>
    </PinInputRootProvider>
  </div>
</template>
