<script lang="ts">
  import type { HTMLProps } from "@ark-ui/svelte";
  import type { ClassValue } from "tailwind-variants";
  import { alertDialogVariants } from "@ark-preset/core";

  let { class: className, children, ...rest }: HTMLProps<"div"> = $props();

  const styles = alertDialogVariants();
</script>

<div class={styles.footer({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</div>
