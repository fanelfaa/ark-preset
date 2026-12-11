<script lang="ts">
  import { Pagination, type PaginationPrevTriggerProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PaginationPrevTriggerProps = $props();

  const styles = paginationVariants();
</script>

<Pagination.PrevTrigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Pagination.PrevTrigger>
