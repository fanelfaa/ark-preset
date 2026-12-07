<script setup lang="ts">
import { provide, ref, toRef, type PropType } from "vue";
import type { SelectRootProps } from "@ark-ui/vue/select";
import { SelectBase } from "./select.base";
import { selectSearchableKey } from "./select-context";

const props = defineProps({
  collection: {
    type: Object as PropType<SelectRootProps<{ label: string; value: string }>["collection"]>,
    required: true,
  },
  error: { type: Boolean, default: false },
  searchable: { type: Boolean, default: false },
  positioning: {
    type: Object as PropType<SelectRootProps<{ label: string; value: string }>["positioning"]>,
    default: undefined,
  },
});

const emit = defineEmits<{ search: [value: string] }>();

const searchValue = ref("");

function onSearch(value: string) {
  searchValue.value = value;
  emit("search", value);
}

function onOpenChange(details: { open: boolean }) {
  if (details.open && props.searchable) onSearch("");
}

provide(selectSearchableKey, { searchable: toRef(props, "searchable"), searchValue, onSearch });
</script>

<template>
  <SelectBase.Root
    :collection="collection"
    :error="error"
    :positioning="{ placement: 'bottom', sameWidth: true, ...positioning }"
    @open-change="onOpenChange"
  >
    <slot />
  </SelectBase.Root>
</template>
