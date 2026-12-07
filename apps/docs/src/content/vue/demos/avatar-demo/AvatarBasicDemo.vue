<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from "@ark-preset/vue";
</script>

<template>
  <Avatar>
    <AvatarFallback>JD</AvatarFallback>
    <AvatarImage src="https://i.pravatar.cc/150?u=john" alt="John Doe" />
  </Avatar>
</template>
