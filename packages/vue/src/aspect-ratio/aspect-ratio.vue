<script setup lang="ts">
import type { ClassValue } from "tailwind-variants";
import { ark } from "@ark-ui/vue/factory";
import { aspectRatioVariants } from "@ark-preset/core";

defineOptions({ inheritAttrs: false });

withDefaults(defineProps<{ ratio?: number }>(), { ratio: 16 / 9 });
</script>

<template>
  <ark.div
    v-bind="{ ...$attrs, class: aspectRatioVariants({ class: $attrs.class as ClassValue }) }"
    :style="[{ paddingBottom: `${100 / ratio}%` }, $attrs.style as any]"
  >
    <ark.div class="absolute inset-0" style="position: absolute; inset: 0">
      <slot />
    </ark.div>
  </ark.div>
</template>
