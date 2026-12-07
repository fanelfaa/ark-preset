<script setup lang="ts">
import { ref } from "vue";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, Button } from "@ark-preset/vue";

const open = ref(false);
</script>

<template>
  <div class="flex items-center gap-4">
    <Button @click="open = true">Open Dialog</Button>
    <Dialog v-model:open="open">
      <DialogTrigger>Trigger</DialogTrigger>
      <DialogContent>
        <DialogTitle>Controlled Dialog</DialogTitle>
      </DialogContent>
    </Dialog>
  </div>
</template>
