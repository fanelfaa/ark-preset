<script setup lang="ts">
import { usePasswordInput } from "@ark-ui/vue/password-input";
import { Button, PasswordInputRootProvider } from "@ark-preset/vue";

const passwordInput = usePasswordInput();
</script>

<template>
  <div class="space-y-4">
    <Button @click="passwordInput.toggleVisible()">Toggle</Button>

    <PasswordInputRootProvider :value="passwordInput" placeholder="Enter your password" />
  </div>
</template>
