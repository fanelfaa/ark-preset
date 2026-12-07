<script setup lang="ts">
import { ref } from "vue";
import { TagsInput } from "@ark-preset/vue";

const value = ref(["Solid"]);
</script>

<template>
  <div class="space-y-6">
    <div>
      <p class="text-sm text-muted-foreground mb-2">Tags: {{ value.join(", ") }}</p>
      <TagsInput v-model="value" label="Frameworks" />
    </div>
  </div>
</template>
