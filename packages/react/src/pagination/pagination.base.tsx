"use client";

import { createContext, useContext } from "react";
import { Pagination as ArkPagination } from "@ark-ui/react/pagination";
import { paginationVariants, type PaginationVariants } from "@ark-preset/core";

type PaginationVariantContextValue = Pick<PaginationVariants, "size">;

const PaginationVariantContext = createContext<PaginationVariantContextValue | undefined>(
  undefined,
);

const usePaginationVariant = () => useContext(PaginationVariantContext);

const styles = paginationVariants();

function Root({ className, size, ...props }: ArkPagination.RootProps & PaginationVariants) {
  return (
    <PaginationVariantContext.Provider value={{ size }}>
      <ArkPagination.Root className={styles.root({ className, size })} {...props} />
    </PaginationVariantContext.Provider>
  );
}

function RootProvider({
  className,
  size,
  ...props
}: ArkPagination.RootProviderProps & PaginationVariants) {
  return (
    <PaginationVariantContext.Provider value={{ size }}>
      <ArkPagination.RootProvider className={styles.root({ className, size })} {...props} />
    </PaginationVariantContext.Provider>
  );
}

function Ellipsis({ className, size, ...props }: ArkPagination.EllipsisProps & PaginationVariants) {
  const ctx = usePaginationVariant();
  return (
    <ArkPagination.Ellipsis
      className={styles.ellipsis({ className, size: size ?? ctx?.size })}
      {...props}
    />
  );
}

function FirstTrigger({ className, ...props }: ArkPagination.FirstTriggerProps) {
  return <ArkPagination.FirstTrigger className={styles.trigger({ className })} {...props} />;
}

function Item({ className, size, ...props }: ArkPagination.ItemProps & PaginationVariants) {
  const ctx = usePaginationVariant();
  return (
    <ArkPagination.Item
      className={styles.item({
        className,
        size: size ?? ctx?.size,
      })}
      {...props}
    />
  );
}

function LastTrigger({ className, ...props }: ArkPagination.LastTriggerProps) {
  return <ArkPagination.LastTrigger className={styles.trigger({ className })} {...props} />;
}

function NextTrigger({ className, ...props }: ArkPagination.NextTriggerProps) {
  return <ArkPagination.NextTrigger className={styles.trigger({ className })} {...props} />;
}

function PrevTrigger({ className, ...props }: ArkPagination.PrevTriggerProps) {
  return <ArkPagination.PrevTrigger className={styles.trigger({ className })} {...props} />;
}

export const Pagination = {
  Root,
  RootProvider,
  Ellipsis,
  FirstTrigger,
  Item,
  LastTrigger,
  NextTrigger,
  PrevTrigger,
};

export { PaginationVariantContext, usePaginationVariant };
