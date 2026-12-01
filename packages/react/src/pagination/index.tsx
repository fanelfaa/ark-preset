"use client";

import { Pagination as ArkPagination } from "@ark-ui/react/pagination";
import { paginationVariants, type PaginationVariants } from "@ark-preset/core";
import { Pagination as PaginationBase } from "./pagination.base";

function Pagination({
  className,
  size,
  children,
  ...props
}: ArkPagination.RootProps & PaginationVariants) {
  return (
    <PaginationBase.Root className={className} size={size} {...props}>
      {children}
    </PaginationBase.Root>
  );
}

const PaginationRoot = Pagination;

function PaginationItem({ className, ...props }: ArkPagination.ItemProps & PaginationVariants) {
  return <PaginationBase.Item className={className} {...props} />;
}

const PaginationPrevTrigger = PaginationBase.PrevTrigger;
const PaginationNextTrigger = PaginationBase.NextTrigger;
const PaginationFirstTrigger = PaginationBase.FirstTrigger;
const PaginationLastTrigger = PaginationBase.LastTrigger;
const PaginationEllipsis = PaginationBase.Ellipsis;

function PaginationPageList() {
  return (
    <ArkPagination.Context>
      {(pagination) =>
        pagination.pages.map((page, index) =>
          page.type === "page" ? (
            <PaginationBase.Item key={page.value} type="page" value={page.value}>
              {page.value}
            </PaginationBase.Item>
          ) : (
            <PaginationBase.Ellipsis key={`ellipsis-${index}`} index={index}>
              ...
            </PaginationBase.Ellipsis>
          ),
        )
      }
    </ArkPagination.Context>
  );
}

export {
  Pagination,
  PaginationRoot,
  PaginationItem,
  PaginationPrevTrigger,
  PaginationNextTrigger,
  PaginationFirstTrigger,
  PaginationLastTrigger,
  PaginationEllipsis,
  PaginationPageList,
  PaginationBase,
  paginationVariants,
  type PaginationVariants,
};
