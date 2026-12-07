<script setup lang="ts">
import { onMounted, ref } from "vue";
import { DrawerBase } from "./drawer.base";

defineOptions({ inheritAttrs: false });

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <DrawerBase.Backdrop />
    <DrawerBase.Positioner>
      <DrawerBase.Content v-bind="$attrs">
        <slot />
        <DrawerBase.CloseTrigger aria-label="Close">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            class="size-4"
          >
            <path d="M18 6L6 18" />
            <path d="M6 6l12 12" />
          </svg>
        </DrawerBase.CloseTrigger>
      </DrawerBase.Content>
    </DrawerBase.Positioner>
  </Teleport>
</template>
