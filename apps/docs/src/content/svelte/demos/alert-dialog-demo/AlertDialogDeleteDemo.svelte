<script lang="ts">
  import { useDialog } from "@ark-ui/svelte/dialog";
  import {
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogCancel,
    AlertDialogAction,
    AlertDialogBase,
    Button,
  } from "@ark-preset/svelte";

  const id = $props.id();

  const dialog = useDialog({ id, defaultOpen: false });
  let deleted = $state(false);

  const handleDelete = () => {
    dialog().setOpen(false);
    deleted = true;
  };
</script>

<div class="space-y-4">
  <p class="text-sm text-muted-foreground">Open: {dialog().open}</p>

  <Button variant="destructive" disabled={deleted} onclick={() => dialog().setOpen(true)}>
    {deleted ? "Account Deleted" : "Delete Account"}
  </Button>

  {#if deleted}
    <p class="text-sm text-destructive">Account has been deleted. (Demo only)</p>
  {/if}

  <AlertDialogBase.RootProvider value={dialog}>
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete Account</AlertDialogTitle>
        <AlertDialogDescription>
          This will permanently delete your account and remove your data from our servers.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
        <AlertDialogAction variant="destructive" onclick={handleDelete}>Delete</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialogBase.RootProvider>
</div>
