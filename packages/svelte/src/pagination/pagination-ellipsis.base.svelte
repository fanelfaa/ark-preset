<script lang="ts">
  import { getContext } from "svelte";
  import { Pagination, type PaginationEllipsisProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
  import { paginationSizeKey, type PaginationSizeContext } from "./pagination-context";

  interface Props extends PaginationEllipsisProps {
    size?: PaginationVariants["size"];
  }

  let { ref = $bindable(null), size, class: className, children, ...rest }: Props = $props();

  const ctxSize = getContext<PaginationSizeContext | undefined>(paginationSizeKey);
  const styles = paginationVariants();
</script>

<Pagination.Ellipsis
  bind:ref
  class={styles.ellipsis({ size: size ?? ctxSize?.(), class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Pagination.Ellipsis>
