<script lang="ts">
  import { PinInput, PinInputControl, PinInputInput, PinInputLabel } from "../../src/pin-input";

  let { ...rest }: { class?: string } = $props();
</script>

<PinInput {...rest}>
  <PinInputLabel>Code</PinInputLabel>
  <PinInputControl>
    {#each [0, 1, 2, 3] as i (i)}
      <PinInputInput index={i} />
    {/each}
  </PinInputControl>
</PinInput>
