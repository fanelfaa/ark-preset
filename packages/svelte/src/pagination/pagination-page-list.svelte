<script lang="ts">
  import { Pagination } from "@ark-ui/svelte/pagination";
  import { PaginationBase } from "./pagination.base";
</script>

<Pagination.Context>
  {#snippet render(pagination)}
    {#each pagination().pages as page, index (page.type === "page" ? page.value : `ellipsis-${index}`)}
      {#if page.type === "page"}
        <PaginationBase.Item type="page" value={page.value}>{page.value}</PaginationBase.Item>
      {:else}
        <PaginationBase.Ellipsis {index}>...</PaginationBase.Ellipsis>
      {/if}
    {/each}
  {/snippet}
</Pagination.Context>
