<script setup lang="ts">
import type { PropType } from "vue";
import type { DatePickerDateView } from "@ark-ui/vue/date-picker";
import { buttonVariants } from "@ark-preset/core";
import { DatePickerBase } from "./date-picker.base";

defineProps({
  view: { type: String as PropType<DatePickerDateView>, required: true },
});

const ghost = buttonVariants({ variant: "ghost" });
const outline = buttonVariants({ variant: "outline" });
const dayCell = buttonVariants({ variant: "ghost", class: "aspect-square px-0" });
</script>

<template>
  <DatePickerBase.View :view="view">
    <DatePickerBase.Context v-slot="ctx">
      <DatePickerBase.ViewControl>
        <DatePickerBase.PrevTrigger :class="outline">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M15 6l-6 6l6 6" />
            <title>Previous</title>
          </svg>
        </DatePickerBase.PrevTrigger>
        <DatePickerBase.ViewTrigger :class="ghost">
          <DatePickerBase.RangeText />
        </DatePickerBase.ViewTrigger>
        <DatePickerBase.NextTrigger :class="outline">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4"
          >
            <path d="M9 6l6 6l-6 6" />
            <title>Next</title>
          </svg>
        </DatePickerBase.NextTrigger>
      </DatePickerBase.ViewControl>
      <DatePickerBase.Table>
        <DatePickerBase.TableHead v-if="view === 'day'">
          <DatePickerBase.TableRow>
            <DatePickerBase.TableHeader v-for="(weekDay, i) in ctx.weekDays" :key="i">
              {{ weekDay.short }}
            </DatePickerBase.TableHeader>
          </DatePickerBase.TableRow>
        </DatePickerBase.TableHead>
        <DatePickerBase.TableBody>
          <template v-if="view === 'day'">
            <DatePickerBase.TableRow v-for="(week, wi) in ctx.weeks" :key="wi">
              <DatePickerBase.TableCell v-for="(day, di) in week" :key="di" :value="day">
                <DatePickerBase.TableCellTrigger :class="dayCell">
                  {{ day.day }}
                </DatePickerBase.TableCellTrigger>
              </DatePickerBase.TableCell>
            </DatePickerBase.TableRow>
          </template>
          <template v-else-if="view === 'month'">
            <DatePickerBase.TableRow
              v-for="(months, mi) in ctx.getMonthsGrid({ columns: 4, format: 'short' })"
              :key="mi"
            >
              <DatePickerBase.TableCell
                v-for="(month, mii) in months"
                :key="mii"
                :value="month.value"
              >
                <DatePickerBase.TableCellTrigger :class="ghost">
                  {{ month.label }}
                </DatePickerBase.TableCellTrigger>
              </DatePickerBase.TableCell>
            </DatePickerBase.TableRow>
          </template>
          <template v-else-if="view === 'year'">
            <DatePickerBase.TableRow
              v-for="(years, yi) in ctx.getYearsGrid({ columns: 4 })"
              :key="yi"
            >
              <DatePickerBase.TableCell v-for="(year, yii) in years" :key="yii" :value="year.value">
                <DatePickerBase.TableCellTrigger :class="ghost">
                  {{ year.label }}
                </DatePickerBase.TableCellTrigger>
              </DatePickerBase.TableCell>
            </DatePickerBase.TableRow>
          </template>
        </DatePickerBase.TableBody>
      </DatePickerBase.Table>
    </DatePickerBase.Context>
  </DatePickerBase.View>
</template>
