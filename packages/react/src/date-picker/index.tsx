"use client";

import type { ComponentProps, ReactNode } from "react";
import { DatePicker as ArkDatePicker } from "@ark-ui/react/date-picker";
import type { DateValue } from "@internationalized/date";
import { Portal } from "@ark-ui/react/portal";
import { buttonVariants, datePickerVariants } from "@ark-preset/core";
import { DatePickerBase } from "./date-picker.base";

const styles = datePickerVariants();

function CalendarIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      {...props}
    >
      <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z" />
      <path d="M16 3v4" />
      <path d="M8 3v4" />
      <path d="M4 11h16" />
      <path d="M11 15h1" />
      <path d="M12 15v3" />
      <title>Calendar</title>
    </svg>
  );
}

function ChevronLeftIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      {...props}
    >
      <path d="M15 6l-6 6l6 6" />
      <title>Previous</title>
    </svg>
  );
}

function ChevronRightIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      {...props}
    >
      <path d="M9 6l6 6l-6 6" />
      <title>Next</title>
    </svg>
  );
}

function XIcon(props: ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-3"
      {...props}
    >
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
      <title>Remove</title>
    </svg>
  );
}

function CalendarGridView({ view }: { view: "day" | "month" | "year" }) {
  return (
    <DatePickerBase.View view={view}>
      <DatePickerBase.Context>
        {(ctx) => (
          <>
            <DatePickerBase.ViewControl>
              <DatePickerBase.PrevTrigger className={buttonVariants({ variant: "outline" })}>
                <ChevronLeftIcon />
              </DatePickerBase.PrevTrigger>
              <DatePickerBase.ViewTrigger className={buttonVariants({ variant: "ghost" })}>
                <DatePickerBase.RangeText />
              </DatePickerBase.ViewTrigger>
              <DatePickerBase.NextTrigger className={buttonVariants({ variant: "outline" })}>
                <ChevronRightIcon />
              </DatePickerBase.NextTrigger>
            </DatePickerBase.ViewControl>
            <DatePickerBase.Table>
              {view === "day" && (
                <DatePickerBase.TableHead>
                  <DatePickerBase.TableRow>
                    {ctx.weekDays.map((weekDay: { short: string }, i: number) => (
                      <DatePickerBase.TableHeader key={i}>
                        {weekDay.short}
                      </DatePickerBase.TableHeader>
                    ))}
                  </DatePickerBase.TableRow>
                </DatePickerBase.TableHead>
              )}
              <DatePickerBase.TableBody>
                {view === "day" &&
                  ctx.weeks.map((week: DateValue[], wi: number) => (
                    <DatePickerBase.TableRow key={wi}>
                      {week.map((day: DateValue, di: number) => (
                        <DatePickerBase.TableCell key={di} value={day}>
                          <DatePickerBase.TableCellTrigger
                            className={buttonVariants({
                              variant: "ghost",
                              className: "aspect-square px-0",
                            })}
                          >
                            {day.day}
                          </DatePickerBase.TableCellTrigger>
                        </DatePickerBase.TableCell>
                      ))}
                    </DatePickerBase.TableRow>
                  ))}
                {view === "month" &&
                  ctx
                    .getMonthsGrid({ columns: 4, format: "short" })
                    .map((months: { value: number; label: string }[], mi: number) => (
                      <DatePickerBase.TableRow key={mi}>
                        {months.map((month, mii: number) => (
                          <DatePickerBase.TableCell key={mii} value={month.value}>
                            <DatePickerBase.TableCellTrigger
                              className={buttonVariants({ variant: "ghost" })}
                            >
                              {month.label}
                            </DatePickerBase.TableCellTrigger>
                          </DatePickerBase.TableCell>
                        ))}
                      </DatePickerBase.TableRow>
                    ))}
                {view === "year" &&
                  ctx
                    .getYearsGrid({ columns: 4 })
                    .map((years: { value: number; label: string }[], yi: number) => (
                      <DatePickerBase.TableRow key={yi}>
                        {years.map((year, yii: number) => (
                          <DatePickerBase.TableCell key={yii} value={year.value}>
                            <DatePickerBase.TableCellTrigger
                              className={buttonVariants({ variant: "ghost" })}
                            >
                              {year.label}
                            </DatePickerBase.TableCellTrigger>
                          </DatePickerBase.TableCell>
                        ))}
                      </DatePickerBase.TableRow>
                    ))}
              </DatePickerBase.TableBody>
            </DatePickerBase.Table>
          </>
        )}
      </DatePickerBase.Context>
    </DatePickerBase.View>
  );
}

type SingleControlProps = {
  placeholder?: string;
  clearLabel?: string | ReactNode;
  clearable?: boolean;
  error?: boolean;
};

function SingleControl({ placeholder, error, clearable }: SingleControlProps) {
  return (
    <>
      <DatePickerBase.Input placeholder={placeholder} error={error} />
      {clearable && (
        <DatePickerBase.ClearTrigger>
          <XIcon className="size-4" />
        </DatePickerBase.ClearTrigger>
      )}
      <DatePickerBase.Trigger>
        <CalendarIcon />
      </DatePickerBase.Trigger>
    </>
  );
}

type RangeControlProps = {
  clearLabel?: string | ReactNode;
  clearable?: boolean;
  error?: boolean;
};

function RangeControl({ error, clearable }: RangeControlProps) {
  return (
    <>
      <DatePickerBase.Input placeholder="Start date" error={error} index={0} />
      <span className="text-sm text-muted-foreground select-none hidden sm:inline-block">—</span>
      <DatePickerBase.Input placeholder="End date" error={error} index={1} />
      <div className="flex items-center gap-1">
        {clearable && (
          <DatePickerBase.ClearTrigger>
            <XIcon className="size-4" />
          </DatePickerBase.ClearTrigger>
        )}
        <DatePickerBase.Trigger>
          <CalendarIcon />
        </DatePickerBase.Trigger>
      </div>
    </>
  );
}

type MultipleControlProps = {
  placeholder?: string;
  clearLabel?: string | ReactNode;
  clearable?: boolean;
  error?: boolean;
};

function MultipleControl({ placeholder, clearable }: MultipleControlProps) {
  return (
    <DatePickerBase.Context>
      {(ctx) => (
        <>
          <div className={styles.selectedValue()}>
            {ctx.value.length > 0 ? (
              ctx.value.map((date: DateValue, index: number) => {
                const fmt = (d: DateValue) =>
                  d.toDate("UTC").toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  });
                return (
                  <span key={index} className={styles.selectedValueTag()}>
                    {fmt(date)}
                    <button
                      className={styles.selectedValueRemove()}
                      onClick={() =>
                        ctx.setValue(ctx.value.filter((_: DateValue, i: number) => i !== index))
                      }
                      aria-label={`Remove ${fmt(date)}`}
                    >
                      <XIcon />
                    </button>
                  </span>
                );
              })
            ) : (
              <span className={styles.selectedValuePlaceholder()}>
                {placeholder || "Select dates..."}
              </span>
            )}
          </div>
          {clearable && (
            <DatePickerBase.ClearTrigger>
              <XIcon className="size-4" />
            </DatePickerBase.ClearTrigger>
          )}
          <DatePickerBase.Trigger>
            <CalendarIcon />
          </DatePickerBase.Trigger>
        </>
      )}
    </DatePickerBase.Context>
  );
}

type DatePickerProps = ComponentProps<typeof ArkDatePicker.Root> & {
  label?: string;
  placeholder?: string;
  clearLabel?: string | ReactNode;
  clearable?: boolean;
  error?: boolean;
};

function DatePicker({
  className,
  label,
  placeholder,
  clearLabel,
  clearable = false,
  error,
  ...props
}: DatePickerProps) {
  const selectionMode = props.selectionMode ?? "single";

  return (
    <DatePickerBase.Root
      className={className}
      positioning={{ placement: "bottom-end", ...props.positioning }}
      {...props}
    >
      {label && <DatePickerBase.Label error={error}>{label}</DatePickerBase.Label>}
      <DatePickerBase.Control error={error}>
        {(selectionMode === "single" || selectionMode === undefined) && (
          <SingleControl
            placeholder={placeholder}
            clearLabel={clearLabel}
            clearable={clearable}
            error={error}
          />
        )}
        {selectionMode === "range" && (
          <RangeControl clearLabel={clearLabel} clearable={clearable} error={error} />
        )}
        {selectionMode === "multiple" && (
          <MultipleControl
            placeholder={placeholder}
            clearLabel={clearLabel}
            clearable={clearable}
            error={error}
          />
        )}
      </DatePickerBase.Control>
      <Portal>
        <DatePickerBase.Positioner>
          <DatePickerBase.Content>
            <CalendarGridView view="day" />
            <CalendarGridView view="month" />
            <CalendarGridView view="year" />
          </DatePickerBase.Content>
        </DatePickerBase.Positioner>
      </Portal>
    </DatePickerBase.Root>
  );
}

export { DatePicker, DatePickerBase };

export { datePickerVariants, type DatePickerVariants } from "@ark-preset/core";
