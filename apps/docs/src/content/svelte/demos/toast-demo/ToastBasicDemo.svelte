<script lang="ts">
  import { Button, createToaster, Toaster } from "@ark-preset/svelte";

  const toaster = createToaster({ placement: "bottom-end" });
</script>

<div>
  <Button onclick={() => toaster.create({ title: "Hello", description: "World" })}>
    Show Toast
  </Button>
  <Toaster {toaster} />
</div>
