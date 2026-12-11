<script lang="ts">
  import { setContext } from "svelte";
  import { Pagination, type PaginationRootProviderProps } from "@ark-ui/svelte/pagination";
  import type { ClassValue } from "tailwind-variants";
  import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
  import { paginationSizeKey } from "./pagination-context";

  interface Props extends PaginationRootProviderProps {
    size?: PaginationVariants["size"];
  }

  let { ref = $bindable(null), size, class: className, children, ...rest }: Props = $props();

  setContext(paginationSizeKey, () => size);

  const styles = paginationVariants();
</script>

<Pagination.RootProvider bind:ref class={styles.root({ size, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Pagination.RootProvider>
