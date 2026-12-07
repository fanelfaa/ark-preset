<script setup lang="ts">
import { Slider, SliderLabel, SliderControl, SliderThumb } from "@ark-preset/vue";
</script>

<template>
  <Slider :default-value="[50]" disabled>
    <SliderLabel>Disabled Slider</SliderLabel>
    <SliderControl>
      <SliderThumb :index="0" />
    </SliderControl>
  </Slider>
</template>
