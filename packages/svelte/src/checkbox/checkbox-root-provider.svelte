<script lang="ts">
  import type { CheckboxRootProviderProps } from "@ark-ui/svelte/checkbox";
  import { CheckboxBase } from "./checkbox.base";
  import CheckboxControl from "./checkbox-control.svelte";

  let { ref = $bindable(null), children, ...rest }: CheckboxRootProviderProps = $props();
</script>

<CheckboxBase.RootProvider bind:ref {...rest}>
  <CheckboxControl />
  {@render children?.()}
</CheckboxBase.RootProvider>
