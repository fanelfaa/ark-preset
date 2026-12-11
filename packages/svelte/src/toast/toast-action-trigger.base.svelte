<script lang="ts">
  import { Toast, type ToastActionTriggerProps } from "@ark-ui/svelte/toast";
  import type { ClassValue } from "tailwind-variants";
  import { toastVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ToastActionTriggerProps = $props();

  const styles = toastVariants();
</script>

<Toast.ActionTrigger bind:ref class={styles.actionTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Toast.ActionTrigger>
