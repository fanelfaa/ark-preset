<script setup lang="ts">
import { RadioGroup, RadioGroupItem } from "@ark-preset/vue";
</script>

<template>
  <RadioGroup default-value="1" orientation="horizontal">
    <RadioGroupItem value="1">Credit Card</RadioGroupItem>
    <RadioGroupItem value="2">Paypal</RadioGroupItem>
    <RadioGroupItem value="3">Debit</RadioGroupItem>
  </RadioGroup>
</template>
