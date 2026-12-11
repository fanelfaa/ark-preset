<script lang="ts">
  import { PinInput, PinInputControl, PinInputInput, PinInputLabel } from "@ark-preset/svelte";
</script>

<PinInput placeholder="•" mask>
  <PinInputLabel>PIN</PinInputLabel>
  <PinInputControl>
    {#each [0, 1, 2, 3] as id (id)}
      <PinInputInput index={id} />
    {/each}
  </PinInputControl>
</PinInput>
