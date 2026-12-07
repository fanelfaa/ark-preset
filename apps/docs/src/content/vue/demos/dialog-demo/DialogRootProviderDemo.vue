<script setup lang="ts">
import { useDialog } from "@ark-ui/vue/dialog";
import {
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogBase,
  Button,
} from "@ark-preset/vue";

const dialog = useDialog({ defaultOpen: false });
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">Open: {{ dialog.open }}</output>

    <div class="flex gap-2">
      <Button variant="secondary" @click="dialog.setOpen(true)">Open Dialog From Outside</Button>
    </div>

    <DialogBase.RootProvider :value="dialog">
      <DialogTrigger>Open Dialog</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Externally Controlled Dialog</DialogTitle>
          <DialogDescription>
            This dialog is controlled via <code>useDialog</code>. The buttons and output above
            manage the state from outside the dialog tree.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" @click="dialog.setOpen(false)">Cancel</Button>
          <Button @click="dialog.setOpen(false)">Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </DialogBase.RootProvider>
  </div>
</template>
