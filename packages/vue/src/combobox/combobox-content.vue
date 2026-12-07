<script setup lang="ts">
import { onMounted, ref } from "vue";
import { ScrollArea } from "../scroll-area";
import { ComboboxBase } from "./combobox.base";

defineOptions({ inheritAttrs: false });

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <ComboboxBase.Positioner>
      <ComboboxBase.Content v-bind="$attrs">
        <ComboboxBase.List>
          <ScrollArea class="max-h-60" orientation="vertical">
            <slot />
          </ScrollArea>
        </ComboboxBase.List>
      </ComboboxBase.Content>
    </ComboboxBase.Positioner>
  </Teleport>
</template>
