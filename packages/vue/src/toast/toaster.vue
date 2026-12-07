<script setup lang="ts">
import { onMounted, ref, type PropType } from "vue";
import { Toaster as ArkToaster, type CreateToasterReturn } from "@ark-ui/vue/toast";
import type { ToastVariants } from "@ark-preset/core";
import { ToastBase } from "./toast.base";

defineOptions({ inheritAttrs: false });

defineProps({
  toaster: { type: Object as PropType<CreateToasterReturn<any>>, required: true },
});

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <Teleport v-if="mounted" to="body">
    <ArkToaster :toaster="toaster" v-bind="$attrs">
      <template #default="toast">
        <ToastBase.Root :variant="(toast.type as ToastVariants['variant']) || 'default'">
          <div class="grid gap-1">
            <ToastBase.Title v-if="toast.title">
              <component :is="() => toast.title" />
            </ToastBase.Title>
            <ToastBase.Description v-if="toast.description">
              <component :is="() => toast.description" />
            </ToastBase.Description>
          </div>
          <ToastBase.CloseTrigger>✕</ToastBase.CloseTrigger>
          <ToastBase.ActionTrigger v-if="toast.action">{{
            toast.action.label
          }}</ToastBase.ActionTrigger>
        </ToastBase.Root>
      </template>
    </ArkToaster>
  </Teleport>
</template>
