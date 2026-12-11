<script lang="ts">
  import { Pagination, type PaginationFirstTriggerProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: PaginationFirstTriggerProps = $props();

  const styles = paginationVariants();
</script>

<Pagination.FirstTrigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Pagination.FirstTrigger>
