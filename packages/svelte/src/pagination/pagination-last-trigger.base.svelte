<script lang="ts">
  import { Pagination, type PaginationLastTriggerProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PaginationLastTriggerProps = $props();

  const styles = paginationVariants();
</script>

<Pagination.LastTrigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Pagination.LastTrigger>
