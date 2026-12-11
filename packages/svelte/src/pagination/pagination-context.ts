import type { PaginationVariants } from "@ark-preset/core";

export const paginationSizeKey = Symbol("pagination-size");
export type PaginationSizeContext = () => PaginationVariants["size"];
