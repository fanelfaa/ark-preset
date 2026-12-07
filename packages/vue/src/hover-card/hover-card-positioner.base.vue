<script setup lang="ts">
import { onMounted, ref } from "vue";
import {
  HoverCardPositioner as ArkHoverCardPositioner,
  type HoverCardPositionerProps,
} from "@ark-ui/vue/hover-card";
import type { ClassValue } from "tailwind-variants";
import { hoverCardVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

export interface Props extends /* @vue-ignore */ HoverCardPositionerProps {}
defineProps<Props>();

const styles = hoverCardVariants();

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <ArkHoverCardPositioner
      v-bind="{ ...$attrs, class: styles.positioner({ class: $attrs.class as ClassValue }) }"
    >
      <template v-if="$slots.default" #default><slot /></template>
    </ArkHoverCardPositioner>
  </Teleport>
</template>
