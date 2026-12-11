<script lang="ts">
  import { Dialog, DialogTrigger, DialogContent, DialogTitle, Button } from "@ark-preset/svelte";

  let open = $state(false);
</script>

<div class="flex items-center gap-4">
  <Button onclick={() => (open = true)}>Open Dialog</Button>
  <Dialog bind:open>
    <DialogTrigger>Trigger</DialogTrigger>
    <DialogContent>
      <DialogTitle>Controlled Dialog</DialogTitle>
    </DialogContent>
  </Dialog>
</div>
