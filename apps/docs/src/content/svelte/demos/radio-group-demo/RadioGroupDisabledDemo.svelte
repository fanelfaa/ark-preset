<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "@ark-preset/svelte";

  const paymentMethods = [
    { value: "1", label: "Credit Card" },
    { value: "2", label: "Paypal" },
    { value: "3", label: "Debit", disabled: true },
  ];
</script>

<div>
  <RadioGroup defaultValue="1" orientation="horizontal">
    {#each paymentMethods as method (method.value)}
      <RadioGroupItem value={method.value} disabled={method.disabled}>
        {method.label}
      </RadioGroupItem>
    {/each}
  </RadioGroup>
</div>
