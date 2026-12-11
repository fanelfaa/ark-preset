<script lang="ts">
  import { RadioGroup, RadioGroupItem } from "../../src/radio-group";

  let {
    defaultValue,
    class: className,
    disabled = false,
  }: { defaultValue?: string; class?: string; disabled?: boolean } = $props();
</script>

<RadioGroup {defaultValue} class={className}>
  <RadioGroupItem value="1" {disabled}>One</RadioGroupItem>
  <RadioGroupItem value="2">Two</RadioGroupItem>
</RadioGroup>
