<script setup lang="ts">
import { ref } from "vue";
import { RadioGroup, RadioGroupItem } from "@ark-preset/vue";

const paymentMethods = [
  { value: "1", label: "Credit Card" },
  { value: "2", label: "Paypal" },
  { value: "3", label: "Debit" },
];

const value = ref<string | null>("1");
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-muted-foreground">Selected: {{ value }}</p>
    <RadioGroup v-model="value" orientation="horizontal">
      <RadioGroupItem v-for="method in paymentMethods" :key="method.value" :value="method.value">
        {{ method.label }}
      </RadioGroupItem>
    </RadioGroup>
  </div>
</template>
