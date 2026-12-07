import type { InjectionKey, Ref } from "vue";
import type { PaginationVariants } from "@ark-preset/core";

export const paginationSizeKey: InjectionKey<Ref<PaginationVariants["size"]>> =
  Symbol("pagination-size");
