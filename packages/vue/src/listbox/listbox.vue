<script setup lang="ts">
import type { PropType } from "vue";
import type { ListboxRootProps } from "@ark-ui/vue/listbox";
import { ListboxBase } from "./listbox.base";

defineOptions({ inheritAttrs: false });

defineProps({
  collection: {
    type: Object as PropType<ListboxRootProps<any>["collection"]>,
    required: true,
  },
});
</script>

<template>
  <ListboxBase.Root :collection="collection" v-bind="$attrs">
    <ListboxBase.Content><slot /></ListboxBase.Content>
  </ListboxBase.Root>
</template>
