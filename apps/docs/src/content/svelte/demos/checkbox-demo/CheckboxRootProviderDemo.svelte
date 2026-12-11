<script lang="ts">
  import { useCheckbox } from "@ark-ui/svelte/checkbox";
  import { CheckboxRootProvider, CheckboxLabel } from "@ark-preset/svelte";

  const id = $props.id();

  const checkbox = useCheckbox({ id, defaultChecked: true });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Checked: {JSON.stringify(checkbox().checked)}
  </output>

  <CheckboxRootProvider value={checkbox}>
    <CheckboxLabel>Subscribe to newsletter</CheckboxLabel>
  </CheckboxRootProvider>
</div>
