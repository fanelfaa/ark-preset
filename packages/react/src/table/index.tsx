"use client";

import type { ComponentProps, ComponentType } from "react";
import { ark } from "@ark-ui/react/factory";
import { tableVariants, type TableVariants } from "@ark-preset/core";

const styles = tableVariants();

type TableSlot = "table" | "header" | "body" | "row" | "head" | "cell" | "caption";

function createTablePart<E extends "table" | "thead" | "tbody" | "tr" | "th" | "td" | "caption">(
  tag: E,
  slot: TableSlot,
) {
  const Tag = ark[tag] as ComponentType<{ className?: string }>;
  return function TablePart({ className, ...props }: ComponentProps<(typeof ark)[E]>) {
    return <Tag className={styles[slot]({ className })} {...props} />;
  };
}

const Table = createTablePart("table", "table");
const TableHeader = createTablePart("thead", "header");
const TableBody = createTablePart("tbody", "body");
const TableRow = createTablePart("tr", "row");
const TableHead = createTablePart("th", "head");
const TableCell = createTablePart("td", "cell");
const TableCaption = createTablePart("caption", "caption");

export {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  tableVariants,
  type TableVariants,
};
