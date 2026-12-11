<script lang="ts">
  import { Toast, type ToastTitleProps } from "@ark-ui/svelte/toast";
  import type { ClassValue } from "tailwind-variants";
  import { toastVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ToastTitleProps = $props();

  const styles = toastVariants();
</script>

<Toast.Title bind:ref class={styles.title({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Toast.Title>
