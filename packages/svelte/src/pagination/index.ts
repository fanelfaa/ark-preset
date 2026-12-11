import { PaginationBase } from "./pagination.base";

const Pagination = PaginationBase.Root;
const PaginationRoot = PaginationBase.Root;
const PaginationItem = PaginationBase.Item;
const PaginationPrevTrigger = PaginationBase.PrevTrigger;
const PaginationNextTrigger = PaginationBase.NextTrigger;
const PaginationFirstTrigger = PaginationBase.FirstTrigger;
const PaginationLastTrigger = PaginationBase.LastTrigger;
const PaginationEllipsis = PaginationBase.Ellipsis;

export { default as PaginationPageList } from "./pagination-page-list.svelte";
export {
  Pagination,
  PaginationRoot,
  PaginationItem,
  PaginationPrevTrigger,
  PaginationNextTrigger,
  PaginationFirstTrigger,
  PaginationLastTrigger,
  PaginationEllipsis,
  PaginationBase,
};
export { paginationVariants, type PaginationVariants } from "@ark-preset/core";
