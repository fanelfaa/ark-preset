<script lang="ts">
  import { Pagination, type PaginationNextTriggerProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PaginationNextTriggerProps = $props();

  const styles = paginationVariants();
</script>

<Pagination.NextTrigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Pagination.NextTrigger>
