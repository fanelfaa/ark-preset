<script lang="ts">
  import {
    Pagination,
    PaginationPageList,
    PaginationPrevTrigger,
    PaginationNextTrigger,
  } from "../../src/pagination";

  let { ...rest }: { count: number; pageSize: number; defaultPage?: number; class?: string } = $props();
</script>

<Pagination {...rest}>
  <PaginationPrevTrigger>Prev</PaginationPrevTrigger>
  <PaginationPageList />
  <PaginationNextTrigger>Next</PaginationNextTrigger>
</Pagination>
