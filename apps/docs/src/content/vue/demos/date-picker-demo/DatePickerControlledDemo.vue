<script setup lang="ts">
import { ref } from "vue";
import { DatePicker } from "@ark-preset/vue";
import type { DateValue } from "@ark-ui/vue/date-picker";

const value = ref<DateValue[]>([]);
</script>

<template>
  <DatePicker v-model="value" label="Select date" />
</template>
