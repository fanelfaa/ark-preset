<script lang="ts">
  import { Toaster as ArkToaster, type ToasterProps } from "@ark-ui/svelte/toast";
  import { Portal } from "@ark-ui/svelte/portal";
  import type { ToastVariants } from "@ark-preset/core";
  import { ToastBase } from "./toast.base";

  let { ref = $bindable(null), ...rest }: Omit<ToasterProps, "children"> = $props();
</script>

<Portal>
  <ArkToaster bind:ref {...rest}>
    {#snippet children(toast)}
      {@const t = toast()}
      <ToastBase.Root variant={(t.type as ToastVariants["variant"]) || "default"}>
        <div class="grid gap-1">
          {#if t.title}
            <ToastBase.Title>{t.title}</ToastBase.Title>
          {/if}
          {#if t.description}
            <ToastBase.Description>{t.description}</ToastBase.Description>
          {/if}
        </div>
        <ToastBase.CloseTrigger>✕</ToastBase.CloseTrigger>
        {#if t.action}
          <ToastBase.ActionTrigger>{t.action.label}</ToastBase.ActionTrigger>
        {/if}
      </ToastBase.Root>
    {/snippet}
  </ArkToaster>
</Portal>
