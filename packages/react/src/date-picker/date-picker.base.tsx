"use client";

import type { ComponentProps } from "react";
import { DatePicker as ArkDatePicker } from "@ark-ui/react/date-picker";
import { datePickerVariants, labelVariants } from "@ark-preset/core";

const styles = datePickerVariants();

function Root({ className, ...props }: ComponentProps<typeof ArkDatePicker.Root>) {
  return <ArkDatePicker.Root className={styles.root({ className })} {...props} />;
}

const RootProvider = ArkDatePicker.RootProvider;

type LabelProps = ComponentProps<typeof ArkDatePicker.Label> & { error?: boolean };

function Label({ className, error, ...props }: LabelProps) {
  return <ArkDatePicker.Label className={labelVariants({ className, error })} {...props} />;
}

const Context = ArkDatePicker.Context;
const TableHead = ArkDatePicker.TableHead;
const TableBody = ArkDatePicker.TableBody;
const YearSelect = ArkDatePicker.YearSelect;
const MonthSelect = ArkDatePicker.MonthSelect;
const Positioner = ArkDatePicker.Positioner;

type ControlProps = ComponentProps<typeof ArkDatePicker.Control> & { error?: boolean };

function Control({ className, error, ...props }: ControlProps) {
  return <ArkDatePicker.Control className={styles.control({ className, error })} {...props} />;
}

type InputProps = ComponentProps<typeof ArkDatePicker.Input> & { error?: boolean };

function Input({ className, error, ...props }: InputProps) {
  return <ArkDatePicker.Input className={styles.input({ className, error })} {...props} />;
}

function Content({ className, ...props }: ComponentProps<typeof ArkDatePicker.Content>) {
  return <ArkDatePicker.Content className={styles.content({ className })} {...props} />;
}

function View({ className, ...props }: ComponentProps<typeof ArkDatePicker.View>) {
  return <ArkDatePicker.View className={styles.view({ className })} {...props} />;
}

function ViewControl({ className, ...props }: ComponentProps<typeof ArkDatePicker.ViewControl>) {
  return <ArkDatePicker.ViewControl className={styles.viewControl({ className })} {...props} />;
}

function RangeText({ className, ...props }: ComponentProps<typeof ArkDatePicker.RangeText>) {
  return <ArkDatePicker.RangeText className={styles.rangeText({ className })} {...props} />;
}

function Table({ className, ...props }: ComponentProps<typeof ArkDatePicker.Table>) {
  return <ArkDatePicker.Table className={styles.table({ className })} {...props} />;
}

function TableRow({ className, ...props }: ComponentProps<typeof ArkDatePicker.TableRow>) {
  return <ArkDatePicker.TableRow className={styles.tableRow({ className })} {...props} />;
}

function TableHeader({ className, ...props }: ComponentProps<typeof ArkDatePicker.TableHeader>) {
  return <ArkDatePicker.TableHeader className={styles.tableHeader({ className })} {...props} />;
}

function TableCell({ className, ...props }: ComponentProps<typeof ArkDatePicker.TableCell>) {
  return <ArkDatePicker.TableCell className={styles.tableCell({ className })} {...props} />;
}

function Trigger({ className, ...props }: ComponentProps<typeof ArkDatePicker.Trigger>) {
  return <ArkDatePicker.Trigger className={styles.trigger({ className })} {...props} />;
}

function ClearTrigger({ className, ...props }: ComponentProps<typeof ArkDatePicker.ClearTrigger>) {
  return <ArkDatePicker.ClearTrigger className={styles.clearTrigger({ className })} {...props} />;
}

function PrevTrigger({ className, ...props }: ComponentProps<typeof ArkDatePicker.PrevTrigger>) {
  return <ArkDatePicker.PrevTrigger className={styles.navTrigger({ className })} {...props} />;
}

function NextTrigger({ className, ...props }: ComponentProps<typeof ArkDatePicker.NextTrigger>) {
  return <ArkDatePicker.NextTrigger className={styles.navTrigger({ className })} {...props} />;
}

function ViewTrigger({ className, ...props }: ComponentProps<typeof ArkDatePicker.ViewTrigger>) {
  return <ArkDatePicker.ViewTrigger className={styles.viewTrigger({ className })} {...props} />;
}

function TableCellTrigger({
  className,
  ...props
}: ComponentProps<typeof ArkDatePicker.TableCellTrigger>) {
  return (
    <ArkDatePicker.TableCellTrigger className={styles.tableCellTrigger({ className })} {...props} />
  );
}

export const DatePickerBase = {
  Root,
  RootProvider,
  Label,
  Context,
  TableHead,
  TableBody,
  YearSelect,
  MonthSelect,
  Positioner,
  Control,
  Input,
  Content,
  View,
  ViewControl,
  RangeText,
  Table,
  TableRow,
  TableHeader,
  TableCell,
  Trigger,
  ClearTrigger,
  PrevTrigger,
  NextTrigger,
  ViewTrigger,
  TableCellTrigger,
};
