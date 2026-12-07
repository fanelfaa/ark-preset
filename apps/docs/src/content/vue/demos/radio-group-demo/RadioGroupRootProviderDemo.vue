<script setup lang="ts">
import { useRadioGroup } from "@ark-ui/vue/radio-group";
import { RadioGroupBase, RadioGroupItem } from "@ark-preset/vue";

const paymentMethods = [
  { value: "1", label: "Credit Card" },
  { value: "2", label: "Paypal" },
  { value: "3", label: "Debit" },
];

const radioGroup = useRadioGroup({ defaultValue: "1" });
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">
      Value: {{ JSON.stringify(radioGroup.value) }}
    </output>
    <RadioGroupBase.RootProvider :value="radioGroup" orientation="horizontal">
      <RadioGroupBase.Label>Payment Method</RadioGroupBase.Label>
      <RadioGroupItem v-for="method in paymentMethods" :key="method.value" :value="method.value">
        {{ method.label }}
      </RadioGroupItem>
    </RadioGroupBase.RootProvider>
  </div>
</template>
