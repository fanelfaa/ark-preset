<script lang="ts">
  import { useRadioGroup } from "@ark-ui/svelte/radio-group";
  import { RadioGroupBase, RadioGroupItem } from "@ark-preset/svelte";

  const paymentMethods = [
    { value: "1", label: "Credit Card" },
    { value: "2", label: "Paypal" },
    { value: "3", label: "Debit" },
  ];

  const id = $props.id();

  const radioGroup = useRadioGroup({ id, defaultValue: "1" });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Value: {JSON.stringify(radioGroup().value)}
  </output>
  <RadioGroupBase.RootProvider value={radioGroup} orientation="horizontal">
    <RadioGroupBase.Label>Payment Method</RadioGroupBase.Label>
    {#each paymentMethods as method (method.value)}
      <RadioGroupItem value={method.value}>{method.label}</RadioGroupItem>
    {/each}
  </RadioGroupBase.RootProvider>
</div>
