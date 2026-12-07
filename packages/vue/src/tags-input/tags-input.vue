<script setup lang="ts">
import { TagsInputBase } from "./tags-input.base";
import TagsInputItem from "./tags-input-item.vue";

defineProps<{ label?: string }>();
</script>

<template>
  <TagsInputBase.Root>
    <TagsInputBase.Context v-slot="api">
      <TagsInputBase.Label v-if="label">{{ label }}</TagsInputBase.Label>
      <slot />
      <TagsInputBase.Control>
        <TagsInputItem
          v-for="(value, index) in api.value"
          :key="`${index}-${value}`"
          :index="index"
          :value="value"
        >
          {{ value }}
        </TagsInputItem>
        <TagsInputBase.Input />
      </TagsInputBase.Control>
    </TagsInputBase.Context>
    <TagsInputBase.HiddenInput />
  </TagsInputBase.Root>
</template>
