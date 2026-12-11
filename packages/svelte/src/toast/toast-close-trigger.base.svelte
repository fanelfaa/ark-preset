<script lang="ts">
  import { Toast, type ToastCloseTriggerProps } from "@ark-ui/svelte/toast";
  import type { ClassValue } from "tailwind-variants";
  import { toastVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ToastCloseTriggerProps = $props();

  const styles = toastVariants();
</script>

<Toast.CloseTrigger bind:ref class={styles.closeTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Toast.CloseTrigger>
