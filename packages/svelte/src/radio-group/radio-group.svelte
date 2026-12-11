<script lang="ts">
  import type { RadioGroupRootProps } from "@ark-ui/svelte/radio-group";
  import { RadioGroupBase } from "./radio-group.base";

  let { ref = $bindable(null), value = $bindable(), children, ...rest }: RadioGroupRootProps = $props();
</script>

<RadioGroupBase.Root bind:ref bind:value {...rest}>
  <RadioGroupBase.Indicator />
  {@render children?.()}
</RadioGroupBase.Root>
