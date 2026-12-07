<script setup lang="ts">
import { NumberInput } from "@ark-preset/vue";
</script>

<template>
  <NumberInput label="Quantity" default-value="1" :min="1" :max="10" />
</template>
