<script lang="ts">
  import { Button, createToaster, Toaster } from "@ark-preset/svelte";

  const toaster = createToaster({ placement: "top-end" });

  const showToast = () =>
    toaster.create({
      title: "File deleted",
      description: "Your file has been removed.",
      action: { label: "Undo", onClick: () => console.log("undo") },
    });
</script>

<div>
  <Button onclick={showToast}>Delete File</Button>
  <Toaster {toaster} />
</div>
