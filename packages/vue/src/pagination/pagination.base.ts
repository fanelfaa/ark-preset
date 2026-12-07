import PaginationRoot from "./pagination-root.base.vue";
import PaginationRootProvider from "./pagination-root-provider.base.vue";
import PaginationEllipsis from "./pagination-ellipsis.base.vue";
import PaginationFirstTrigger from "./pagination-first-trigger.base.vue";
import PaginationItem from "./pagination-item.base.vue";
import PaginationLastTrigger from "./pagination-last-trigger.base.vue";
import PaginationNextTrigger from "./pagination-next-trigger.base.vue";
import PaginationPrevTrigger from "./pagination-prev-trigger.base.vue";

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
