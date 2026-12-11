<script lang="ts">
  import type { RadioGroupItemProps } from "@ark-ui/svelte/radio-group";
  import { RadioGroupBase } from "./radio-group.base";

  let { ref = $bindable(null), children, ...rest }: RadioGroupItemProps = $props();
</script>

<RadioGroupBase.Item bind:ref {...rest}>
  <RadioGroupBase.ItemControl />
  <RadioGroupBase.ItemText>{@render children?.()}</RadioGroupBase.ItemText>
  <RadioGroupBase.ItemHiddenInput />
</RadioGroupBase.Item>
