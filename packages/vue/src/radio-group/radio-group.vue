<script setup lang="ts">
import { RadioGroupBase } from "./radio-group.base";
</script>

<template>
  <RadioGroupBase.Root>
    <RadioGroupBase.Indicator />
    <slot />
  </RadioGroupBase.Root>
</template>
