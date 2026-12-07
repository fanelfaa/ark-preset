<script setup lang="ts">
import { RatingGroup, RatingGroupLabel } from "@ark-preset/vue";
</script>

<template>
  <RatingGroup :count="5" :default-value="2.5" allow-half>
    <RatingGroupLabel>Rate this</RatingGroupLabel>
  </RatingGroup>
</template>
