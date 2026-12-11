<script lang="ts">
  import { Button, createToaster, Toaster } from "@ark-preset/svelte";

  const toaster = createToaster({ placement: "bottom" });
</script>

<div class="flex flex-wrap gap-2">
  <Button
    onclick={() =>
      toaster.create({ title: "Default toast", description: "This is a default message" })}
  >
    Default
  </Button>
  <Button
    variant="secondary"
    onclick={() =>
      toaster.create({ title: "Info toast", description: "This is an info message", type: "info" })}
  >
    Info
  </Button>
  <Button
    variant="secondary"
    onclick={() =>
      toaster.create({
        title: "Success toast",
        description: "Operation completed!",
        type: "success",
      })}
  >
    Success
  </Button>
  <Button
    variant="outline"
    onclick={() =>
      toaster.create({ title: "Warning toast", description: "Please check this", type: "warning" })}
  >
    Warning
  </Button>
  <Button
    variant="destructive"
    onclick={() =>
      toaster.create({ title: "Error toast", description: "Something went wrong", type: "error" })}
  >
    Error
  </Button>
  <Toaster {toaster} />
</div>
