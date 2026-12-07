<script setup lang="ts">
import { useSwitch } from "@ark-ui/vue/switch";
import { SwitchRootProvider, SwitchLabel } from "@ark-preset/vue";

const sw = useSwitch({ defaultChecked: true });
</script>

<template>
  <div class="space-y-4">
    <output class="block text-sm text-muted-foreground">
      Checked: {{ JSON.stringify(sw.checked) }}
    </output>

    <SwitchRootProvider :value="sw">
      <SwitchLabel>Enable notifications</SwitchLabel>
    </SwitchRootProvider>
  </div>
</template>
