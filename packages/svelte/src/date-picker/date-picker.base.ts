import { DatePicker } from "@ark-ui/svelte/date-picker";
import DatePickerRoot from "./date-picker-root.base.svelte";
import DatePickerContent from "./date-picker-content.base.svelte";
import DatePickerViewControl from "./date-picker-view-control.base.svelte";
import DatePickerRangeText from "./date-picker-range-text.base.svelte";
import DatePickerTable from "./date-picker-table.base.svelte";
import DatePickerTableRow from "./date-picker-table-row.base.svelte";
import DatePickerTableHeader from "./date-picker-table-header.base.svelte";
import DatePickerTableCell from "./date-picker-table-cell.base.svelte";
import DatePickerTrigger from "./date-picker-trigger.base.svelte";
import DatePickerClearTrigger from "./date-picker-clear-trigger.base.svelte";
import DatePickerPrevTrigger from "./date-picker-prev-trigger.base.svelte";
import DatePickerNextTrigger from "./date-picker-next-trigger.base.svelte";
import DatePickerViewTrigger from "./date-picker-view-trigger.base.svelte";
import DatePickerTableCellTrigger from "./date-picker-table-cell-trigger.base.svelte";
import DatePickerLabel from "./date-picker-label.base.svelte";
import DatePickerControl from "./date-picker-control.base.svelte";
import DatePickerInput from "./date-picker-input.base.svelte";
import DatePickerView from "./date-picker-view.base.svelte";

export const DatePickerBase = {
  Root: DatePickerRoot,
  Content: DatePickerContent,
  ViewControl: DatePickerViewControl,
  RangeText: DatePickerRangeText,
  Table: DatePickerTable,
  TableRow: DatePickerTableRow,
  TableHeader: DatePickerTableHeader,
  TableCell: DatePickerTableCell,
  Label: DatePickerLabel,
  Control: DatePickerControl,
  Input: DatePickerInput,
  View: DatePickerView,
  Trigger: DatePickerTrigger,
  ClearTrigger: DatePickerClearTrigger,
  PrevTrigger: DatePickerPrevTrigger,
  NextTrigger: DatePickerNextTrigger,
  ViewTrigger: DatePickerViewTrigger,
  TableCellTrigger: DatePickerTableCellTrigger,
  RootProvider: DatePicker.RootProvider,
  Context: DatePicker.Context,
  TableHead: DatePicker.TableHead,
  TableBody: DatePicker.TableBody,
  YearSelect: DatePicker.YearSelect,
  MonthSelect: DatePicker.MonthSelect,
  Positioner: DatePicker.Positioner,
};
