<script lang="ts">
  import { Toast, type ToastDescriptionProps } from "@ark-ui/svelte/toast";
  import type { ClassValue } from "tailwind-variants";
  import { toastVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: ToastDescriptionProps = $props();

  const styles = toastVariants();
</script>

<Toast.Description bind:ref class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Toast.Description>
