<script lang="ts">
  import type { DatePickerDateView } from "@ark-ui/svelte/date-picker";
  import { buttonVariants } from "@ark-preset/core";
  import { DatePickerBase } from "./date-picker.base";

  let { view }: { view: DatePickerDateView } = $props();

  const ghost = buttonVariants({ variant: "ghost" });
  const outline = buttonVariants({ variant: "outline" });
  const dayCell = buttonVariants({ variant: "ghost", class: "aspect-square px-0" });
</script>

<DatePickerBase.View {view}>
  <DatePickerBase.Context>
    {#snippet render(ctx)}
      <DatePickerBase.ViewControl>
        <DatePickerBase.PrevTrigger class={outline}>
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
        <DatePickerBase.ViewTrigger class={ghost}>
          <DatePickerBase.RangeText />
        </DatePickerBase.ViewTrigger>
        <DatePickerBase.NextTrigger class={outline}>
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
        {#if view === "day"}
          <DatePickerBase.TableHead>
            <DatePickerBase.TableRow>
              {#each ctx().weekDays as weekDay, i (i)}
                <DatePickerBase.TableHeader>{weekDay.short}</DatePickerBase.TableHeader>
              {/each}
            </DatePickerBase.TableRow>
          </DatePickerBase.TableHead>
        {/if}
        <DatePickerBase.TableBody>
          {#if view === "day"}
            {#each ctx().weeks as week, wi (wi)}
              <DatePickerBase.TableRow>
                {#each week as day, di (di)}
                  <DatePickerBase.TableCell value={day}>
                    <DatePickerBase.TableCellTrigger class={dayCell}>
                      {day.day}
                    </DatePickerBase.TableCellTrigger>
                  </DatePickerBase.TableCell>
                {/each}
              </DatePickerBase.TableRow>
            {/each}
          {:else if view === "month"}
            {#each ctx().getMonthsGrid({ columns: 4, format: "short" }) as months, mi (mi)}
              <DatePickerBase.TableRow>
                {#each months as month, mii (mii)}
                  <DatePickerBase.TableCell value={month.value}>
                    <DatePickerBase.TableCellTrigger class={ghost}>
                      {month.label}
                    </DatePickerBase.TableCellTrigger>
                  </DatePickerBase.TableCell>
                {/each}
              </DatePickerBase.TableRow>
            {/each}
          {:else if view === "year"}
            {#each ctx().getYearsGrid({ columns: 4 }) as years, yi (yi)}
              <DatePickerBase.TableRow>
                {#each years as year, yii (yii)}
                  <DatePickerBase.TableCell value={year.value}>
                    <DatePickerBase.TableCellTrigger class={ghost}>
                      {year.label}
                    </DatePickerBase.TableCellTrigger>
                  </DatePickerBase.TableCell>
                {/each}
              </DatePickerBase.TableRow>
            {/each}
          {/if}
        </DatePickerBase.TableBody>
      </DatePickerBase.Table>
    {/snippet}
  </DatePickerBase.Context>
</DatePickerBase.View>
