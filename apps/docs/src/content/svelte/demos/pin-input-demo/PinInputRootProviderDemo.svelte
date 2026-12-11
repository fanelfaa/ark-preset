<script lang="ts">
  import { usePinInput } from "@ark-ui/svelte/pin-input";
  import {
    PinInputRootProvider,
    PinInputControl,
    PinInputInput,
    PinInputLabel,
  } from "@ark-preset/svelte";

  const id = $props.id();

  const pinInput = usePinInput({ id });
</script>

<div class="space-y-4">
  <output class="block text-sm text-muted-foreground">
    Value: {JSON.stringify(pinInput().value)}
  </output>

  <PinInputRootProvider value={pinInput}>
    <PinInputLabel>Code</PinInputLabel>
    <PinInputControl>
      {#each [0, 1, 2, 3] as id (id)}
        <PinInputInput index={id} />
      {/each}
    </PinInputControl>
  </PinInputRootProvider>
</div>
