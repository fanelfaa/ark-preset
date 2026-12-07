<script setup lang="ts">
import { inject, onMounted, ref } from "vue";
import { selectVariants } from "@ark-preset/core";
import { ScrollArea } from "../scroll-area";
import { SelectBase } from "./select.base";
import { selectSearchableKey } from "./select-context";

defineOptions({ inheritAttrs: false });

const styles = selectVariants();
const ctx = inject(selectSearchableKey, undefined);

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <SelectBase.Positioner>
      <SelectBase.Content v-bind="$attrs">
        <input
          v-if="ctx?.searchable.value"
          type="text"
          :value="ctx.searchValue.value"
          placeholder="Search..."
          :class="styles.searchInput()"
          @input="ctx.onSearch(($event.target as HTMLInputElement).value)"
          @pointerdown.stop
        />
        <ScrollArea class="max-h-60" orientation="vertical">
          <slot />
        </ScrollArea>
      </SelectBase.Content>
    </SelectBase.Positioner>
  </Teleport>
</template>
