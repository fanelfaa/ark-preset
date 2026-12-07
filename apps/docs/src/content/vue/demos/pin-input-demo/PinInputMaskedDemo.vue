<script setup lang="ts">
import { PinInput, PinInputControl, PinInputInput, PinInputLabel } from "@ark-preset/vue";
</script>

<template>
  <PinInput placeholder="•" mask>
    <PinInputLabel>PIN</PinInputLabel>
    <PinInputControl>
      <PinInputInput v-for="id in [0, 1, 2, 3]" :key="id" :index="id" />
    </PinInputControl>
  </PinInput>
</template>
