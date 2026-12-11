<script lang="ts">
  import type { CheckboxRootProps } from "@ark-ui/svelte/checkbox";
  import { CheckboxBase } from "./checkbox.base";
  import CheckboxControl from "./checkbox-control.svelte";

  let { ref = $bindable(null), checked = $bindable(), children, ...rest }: CheckboxRootProps = $props();
</script>

<CheckboxBase.Root bind:ref bind:checked {...rest}>
  <CheckboxControl />
  {@render children?.()}
</CheckboxBase.Root>
