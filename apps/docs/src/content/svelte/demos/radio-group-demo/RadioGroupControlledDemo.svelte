<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@ark-preset/svelte";

  const paymentMethods = [
    { value: "1", label: "Credit Card" },
    { value: "2", label: "Paypal" },
    { value: "3", label: "Debit" },
  ];

  let value = $state<string | null>("1");
</script>

<div class="space-y-4">
  <p class="text-sm text-muted-foreground">Selected: {value}</p>
  <RadioGroup bind:value orientation="horizontal">
    {#each paymentMethods as method (method.value)}
      <RadioGroupItem value={method.value}>{method.label}</RadioGroupItem>
    {/each}
  </RadioGroup>
</div>
