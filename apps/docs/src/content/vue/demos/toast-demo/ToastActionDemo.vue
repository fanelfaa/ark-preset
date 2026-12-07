<script setup lang="ts">
import { Button, createToaster, Toaster } from "@ark-preset/vue";

const toaster = createToaster({ placement: "top-end" });

const showToast = () =>
  toaster.create({
    title: "File deleted",
    description: "Your file has been removed.",
    action: { label: "Undo", onClick: () => console.log("undo") },
  });
</script>

<template>
  <div>
    <Button @click="showToast">Delete File</Button>
    <Toaster :toaster="toaster" />
  </div>
</template>
