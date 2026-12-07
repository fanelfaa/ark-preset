<script setup lang="ts">
import { Button, createToaster, Toaster } from "@ark-preset/vue";

const toaster = createToaster({ placement: "bottom" });
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Button
      @click="toaster.create({ title: 'Default toast', description: 'This is a default message' })"
    >
      Default
    </Button>
    <Button
      variant="secondary"
      @click="
        toaster.create({
          title: 'Info toast',
          description: 'This is an info message',
          type: 'info',
        })
      "
    >
      Info
    </Button>
    <Button
      variant="secondary"
      @click="
        toaster.create({
          title: 'Success toast',
          description: 'Operation completed!',
          type: 'success',
        })
      "
    >
      Success
    </Button>
    <Button
      variant="outline"
      @click="
        toaster.create({
          title: 'Warning toast',
          description: 'Please check this',
          type: 'warning',
        })
      "
    >
      Warning
    </Button>
    <Button
      variant="destructive"
      @click="
        toaster.create({
          title: 'Error toast',
          description: 'Something went wrong',
          type: 'error',
        })
      "
    >
      Error
    </Button>
    <Toaster :toaster="toaster" />
  </div>
</template>
