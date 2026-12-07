<script setup lang="ts">
import { RadioGroup, RadioGroupItem } from "@ark-preset/vue";

const paymentMethods = [
  { value: "1", label: "Credit Card" },
  { value: "2", label: "Paypal" },
  { value: "3", label: "Debit", disabled: true },
];
</script>

<template>
  <div>
    <RadioGroup default-value="1" orientation="horizontal">
      <RadioGroupItem
        v-for="method in paymentMethods"
        :key="method.value"
        :value="method.value"
        :disabled="method.disabled"
      >
        {{ method.label }}
      </RadioGroupItem>
    </RadioGroup>
  </div>
</template>
