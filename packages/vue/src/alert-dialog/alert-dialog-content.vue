<script setup lang="ts">
import { onMounted, ref } from "vue";
import { AlertDialogBase } from "./alert-dialog.base";

defineOptions({ inheritAttrs: false });

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <AlertDialogBase.Backdrop />
    <AlertDialogBase.Positioner>
      <AlertDialogBase.Content v-bind="$attrs">
        <slot />
      </AlertDialogBase.Content>
    </AlertDialogBase.Positioner>
  </Teleport>
</template>
