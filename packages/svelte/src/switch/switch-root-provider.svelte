<script lang="ts">
  import type { SwitchRootProviderProps } from "@ark-ui/svelte/switch";
  import SwitchRootProvider from "./switch-root-provider.base.svelte";
  import SwitchControl from "./switch-control.svelte";

  let { ref = $bindable(null), children, ...rest }: SwitchRootProviderProps = $props();
</script>

<SwitchRootProvider bind:ref {...rest}>
  <SwitchControl />
  {@render children?.()}
</SwitchRootProvider>
