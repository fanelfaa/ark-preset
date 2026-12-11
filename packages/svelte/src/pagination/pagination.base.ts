import PaginationRoot from "./pagination-root.base.svelte";
import PaginationRootProvider from "./pagination-root-provider.base.svelte";
import PaginationEllipsis from "./pagination-ellipsis.base.svelte";
import PaginationFirstTrigger from "./pagination-first-trigger.base.svelte";
import PaginationItem from "./pagination-item.base.svelte";
import PaginationLastTrigger from "./pagination-last-trigger.base.svelte";
import PaginationNextTrigger from "./pagination-next-trigger.base.svelte";
import PaginationPrevTrigger from "./pagination-prev-trigger.base.svelte";

export const PaginationBase = {
  Root: PaginationRoot,
  RootProvider: PaginationRootProvider,
  Ellipsis: PaginationEllipsis,
  FirstTrigger: PaginationFirstTrigger,
  Item: PaginationItem,
  LastTrigger: PaginationLastTrigger,
  NextTrigger: PaginationNextTrigger,
  PrevTrigger: PaginationPrevTrigger,
};
