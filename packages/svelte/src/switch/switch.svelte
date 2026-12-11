<script lang="ts">
  import type { SwitchRootProps } from "@ark-ui/svelte/switch";
  import SwitchRoot from "./switch-root.base.svelte";
  import SwitchControl from "./switch-control.svelte";

  let { ref = $bindable(null), checked = $bindable(), children, ...rest }: SwitchRootProps = $props();
</script>

<SwitchRoot bind:ref bind:checked {...rest}>
  <SwitchControl />
  {@render children?.()}
</SwitchRoot>
