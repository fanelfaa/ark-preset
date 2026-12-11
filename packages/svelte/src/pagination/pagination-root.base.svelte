<script lang="ts">
  import { setContext } from "svelte";
  import { Pagination, type PaginationRootProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
  import { paginationSizeKey } from "./pagination-context";

  interface Props extends PaginationRootProps {
    size?: PaginationVariants["size"];
  }

  let {
    ref = $bindable(null),
    page = $bindable(),
    pageSize = $bindable(),
    size,
    class: className,
    children,
    ...rest
  }: Props = $props();

  setContext(paginationSizeKey, () => size);

  const styles = paginationVariants();
</script>

<Pagination.Root
  bind:ref
  bind:page
  bind:pageSize
  class={styles.root({ size, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Pagination.Root>
