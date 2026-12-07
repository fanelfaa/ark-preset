<script setup lang="ts">
import { useCheckbox } from "@ark-ui/vue/checkbox";
import { CheckboxRootProvider, CheckboxLabel } from "@ark-preset/vue";

const checkbox = useCheckbox({ defaultChecked: true });
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">
      Checked: {{ JSON.stringify(checkbox.checked) }}
    </output>

    <CheckboxRootProvider :value="checkbox">
      <CheckboxLabel>Subscribe to newsletter</CheckboxLabel>
    </CheckboxRootProvider>
  </div>
</template>
