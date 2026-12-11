<script lang="ts">
  import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogCloseTrigger,
    Button,
  } from "@ark-preset/svelte";
</script>

<Dialog>
  <DialogTrigger>
    {#snippet asChild(props)}
      <Button {...props()}>About Ark UI</Button>
    {/snippet}
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>About Ark UI</DialogTitle>
      <DialogDescription>
        Ark UI is a headless, accessible component library that works with Solid, Vue, React and
        Svelte.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <DialogCloseTrigger variant="outline">Close</DialogCloseTrigger>
      <Button>Learn More</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
