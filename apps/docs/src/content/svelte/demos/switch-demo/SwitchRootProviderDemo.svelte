<script lang="ts">
  import { useSwitch } from "@ark-ui/svelte/switch";
  import { SwitchRootProvider, SwitchLabel } from "@ark-preset/svelte";

  const id = $props.id();

  const sw = useSwitch({ id, defaultChecked: true });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Checked: {JSON.stringify(sw().checked)}
  </output>

  <SwitchRootProvider value={sw}>
    <SwitchLabel>Enable notifications</SwitchLabel>
  </SwitchRootProvider>
</div>
