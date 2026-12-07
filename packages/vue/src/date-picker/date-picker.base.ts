import {
  DatePickerRootProvider,
  DatePickerContext,
  DatePickerTableHead,
  DatePickerTableBody,
  DatePickerYearSelect,
  DatePickerMonthSelect,
  DatePickerPositioner,
} from "@ark-ui/vue/date-picker";
import DatePickerRoot from "./date-picker-root.base.vue";
import DatePickerContent from "./date-picker-content.base.vue";
import DatePickerViewControl from "./date-picker-view-control.base.vue";
import DatePickerRangeText from "./date-picker-range-text.base.vue";
import DatePickerTable from "./date-picker-table.base.vue";
import DatePickerTableRow from "./date-picker-table-row.base.vue";
import DatePickerTableHeader from "./date-picker-table-header.base.vue";
import DatePickerTableCell from "./date-picker-table-cell.base.vue";
import DatePickerTrigger from "./date-picker-trigger.base.vue";
import DatePickerClearTrigger from "./date-picker-clear-trigger.base.vue";
import DatePickerPrevTrigger from "./date-picker-prev-trigger.base.vue";
import DatePickerNextTrigger from "./date-picker-next-trigger.base.vue";
import DatePickerViewTrigger from "./date-picker-view-trigger.base.vue";
import DatePickerTableCellTrigger from "./date-picker-table-cell-trigger.base.vue";

import DatePickerLabel from "./date-picker-label.base.vue";
import DatePickerControl from "./date-picker-control.base.vue";
import DatePickerInput from "./date-picker-input.base.vue";
import DatePickerView from "./date-picker-view.base.vue";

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
  RootProvider: DatePickerRootProvider,
  Context: DatePickerContext,
  TableHead: DatePickerTableHead,
  TableBody: DatePickerTableBody,
  YearSelect: DatePickerYearSelect,
  MonthSelect: DatePickerMonthSelect,
  Positioner: DatePickerPositioner,
};
