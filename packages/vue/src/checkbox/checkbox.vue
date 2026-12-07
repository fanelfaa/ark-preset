<script setup lang="ts">
import { CheckboxBase } from "./checkbox.base";
import CheckboxControl from "./checkbox-control.vue";

defineOptions({ inheritAttrs: false });
</script>

<template>
  <CheckboxBase.Root v-bind="$attrs">
    <CheckboxControl />
    <slot />
  </CheckboxBase.Root>
</template>
