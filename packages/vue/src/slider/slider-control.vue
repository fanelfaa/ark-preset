<script setup lang="ts">
import { SliderBase } from "./slider.base";
</script>

<template>
  <SliderBase.Control>
    <SliderBase.Track>
      <SliderBase.Range />
    </SliderBase.Track>
    <slot />
  </SliderBase.Control>
</template>
