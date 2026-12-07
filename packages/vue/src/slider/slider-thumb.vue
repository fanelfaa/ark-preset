<script setup lang="ts">
import { SliderBase } from "./slider.base";

defineProps<{ index: number }>();
</script>

<template>
  <SliderBase.Thumb :index="index">
    <slot />
    <SliderBase.HiddenInput />
  </SliderBase.Thumb>
</template>
