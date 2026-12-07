<script setup lang="ts">
import { ref } from "vue";
import { useDialog } from "@ark-ui/vue/dialog";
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
} from "@ark-preset/vue";

const dialog = useDialog({ defaultOpen: false });
const deleted = ref(false);

const handleDelete = () => {
  dialog.value.setOpen(false);
  deleted.value = true;
};
</script>

<template>
  <div class="space-y-4">
    <p class="text-sm text-muted-foreground">Open: {{ dialog.open }}</p>

    <Button variant="destructive" :disabled="deleted" @click="dialog.setOpen(true)">
      {{ deleted ? "Account Deleted" : "Delete Account" }}
    </Button>

    <p v-if="deleted" class="text-sm text-destructive">Account has been deleted. (Demo only)</p>

    <AlertDialogBase.RootProvider :value="dialog">
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Account</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete your account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" @click="handleDelete">Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialogBase.RootProvider>
  </div>
</template>
