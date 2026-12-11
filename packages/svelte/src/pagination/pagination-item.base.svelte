<script lang="ts">
  import { getContext } from "svelte";
  import { Pagination, type PaginationItemProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
  import { paginationSizeKey, type PaginationSizeContext } from "./pagination-context";

  interface Props extends PaginationItemProps {
    size?: PaginationVariants["size"];
  }

  let { ref = $bindable(null), size, class: className, children, ...rest }: Props = $props();

  const ctxSize = getContext<PaginationSizeContext | undefined>(paginationSizeKey);
  const styles = paginationVariants();
</script>

<Pagination.Item
  bind:ref
  class={styles.item({ size: size ?? ctxSize?.(), class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</Pagination.Item>
