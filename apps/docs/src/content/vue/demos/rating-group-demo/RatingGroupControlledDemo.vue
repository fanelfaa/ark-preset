<script setup lang="ts">
import { ref } from "vue";
import { RatingGroup } from "@ark-preset/vue";

const value = ref(3);
</script>

<template>
  <div>
    <p class="text-sm text-muted-foreground mb-2">Value: {{ value }}</p>
    <RatingGroup :count="5" v-model="value" />
  </div>
</template>
