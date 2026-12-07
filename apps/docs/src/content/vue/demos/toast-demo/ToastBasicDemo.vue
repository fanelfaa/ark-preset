<script setup lang="ts">
import { Button, createToaster, Toaster } from "@ark-preset/vue";

const toaster = createToaster({ placement: "bottom-end" });
</script>

<template>
  <div>
    <Button @click="toaster.create({ title: 'Hello', description: 'World' })">Show Toast</Button>
    <Toaster :toaster="toaster" />
  </div>
</template>
