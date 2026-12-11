<script lang="ts">
  import type { HTMLProps } from "@ark-ui/svelte";
  import type { ClassValue } from "tailwind-variants";
  import { dialogVariants } from "@ark-preset/core";

  let { class: className, children, ...rest }: HTMLProps<"div"> = $props();

  const styles = dialogVariants();
</script>

<div class={styles.footer({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</div>
