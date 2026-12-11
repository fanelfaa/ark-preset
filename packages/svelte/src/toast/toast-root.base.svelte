<script lang="ts">
  import { Toast, type ToastRootProps } from "@ark-ui/svelte/toast";
  import type { ClassValue } from "tailwind-variants";
  import { toastVariants, type ToastVariants } from "@ark-preset/core";

  interface Props extends ToastRootProps {
    variant?: ToastVariants["variant"];
  }

  let { ref = $bindable(null), variant, class: className, children, ...rest }: Props = $props();
</script>

<Toast.Root
  bind:ref
  class={toastVariants({ variant }).root({ class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Toast.Root>
