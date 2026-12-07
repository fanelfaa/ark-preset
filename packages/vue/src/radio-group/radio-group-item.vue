<script setup lang="ts">
import { RadioGroupBase } from "./radio-group.base";

defineProps<{ value: string }>();
</script>

<template>
  <RadioGroupBase.Item :value="value">
    <RadioGroupBase.ItemControl />
    <RadioGroupBase.ItemText><slot /></RadioGroupBase.ItemText>
    <RadioGroupBase.ItemHiddenInput />
  </RadioGroupBase.Item>
</template>
