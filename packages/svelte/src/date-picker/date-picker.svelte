<script lang="ts">
  import type { DatePickerRootProps, DateValue } from "@ark-ui/svelte/date-picker";
  import { Portal } from "@ark-ui/svelte/portal";
  import { datePickerVariants } from "@ark-preset/core";
  import { DatePickerBase } from "./date-picker.base";
  import DatePickerCalendarGridView from "./date-picker-calendar-grid-view.svelte";

  interface Props extends DatePickerRootProps {
    label?: string;
    placeholder?: string;
    clearable?: boolean;
    error?: boolean;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    view = $bindable(),
    focusedValue = $bindable(),
    label,
    placeholder,
    clearable = false,
    error = false,
    selectionMode = "single",
    positioning,
    ...rest
  }: Props = $props();

  const styles = datePickerVariants();

  const fmt = (d: DateValue) =>
    d.toDate("UTC").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
</script>

{#snippet clearIcon()}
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
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
    <title>Remove</title>
  </svg>
{/snippet}

{#snippet calendarIcon()}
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
    <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z" />
    <path d="M16 3v4" />
    <path d="M8 3v4" />
    <path d="M4 11h16" />
    <path d="M11 15h1" />
    <path d="M12 15v3" />
    <title>Calendar</title>
  </svg>
{/snippet}

<DatePickerBase.Root
  bind:ref
  bind:value
  bind:open
  bind:view
  bind:focusedValue
  {selectionMode}
  positioning={{ placement: "bottom-end", ...positioning }}
  {...rest}
>
  {#if label}<DatePickerBase.Label {error}>{label}</DatePickerBase.Label>{/if}
  <DatePickerBase.Control {error}>
    {#if selectionMode === "single"}
      <DatePickerBase.Input {placeholder} {error} />
      {#if clearable}
        <DatePickerBase.ClearTrigger>{@render clearIcon()}</DatePickerBase.ClearTrigger>
      {/if}
      <DatePickerBase.Trigger>{@render calendarIcon()}</DatePickerBase.Trigger>
    {:else if selectionMode === "range"}
      <DatePickerBase.Input placeholder="Start date" {error} index={0} />
      <span class="text-sm text-muted-foreground select-none hidden sm:inline-block">—</span>
      <DatePickerBase.Input placeholder="End date" {error} index={1} />
      <div class="flex items-center gap-1">
        {#if clearable}
          <DatePickerBase.ClearTrigger>{@render clearIcon()}</DatePickerBase.ClearTrigger>
        {/if}
        <DatePickerBase.Trigger>{@render calendarIcon()}</DatePickerBase.Trigger>
      </div>
    {:else if selectionMode === "multiple"}
      <DatePickerBase.Context>
        {#snippet render(ctx)}
          <div class={styles.selectedValue()}>
            {#if ctx().value.length > 0}
              {#each ctx().value as date, index (index)}
                <span class={styles.selectedValueTag()}>
                  {fmt(date)}
                  <button
                    type="button"
                    class={styles.selectedValueRemove()}
                    aria-label={`Remove ${fmt(date)}`}
                    onclick={() => ctx().setValue(ctx().value.filter((_, i) => i !== index))}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      class="size-3"
                    >
                      <path d="M18 6l-12 12" />
                      <path d="M6 6l12 12" />
                      <title>Remove</title>
                    </svg>
                  </button>
                </span>
              {/each}
            {:else}
              <span class={styles.selectedValuePlaceholder()}>
                {placeholder || "Select dates..."}
              </span>
            {/if}
          </div>
        {/snippet}
      </DatePickerBase.Context>
      {#if clearable}
        <DatePickerBase.ClearTrigger>{@render clearIcon()}</DatePickerBase.ClearTrigger>
      {/if}
      <DatePickerBase.Trigger>{@render calendarIcon()}</DatePickerBase.Trigger>
    {/if}
  </DatePickerBase.Control>
  <Portal>
    <DatePickerBase.Positioner>
      <DatePickerBase.Content>
        <DatePickerCalendarGridView view="day" />
        <DatePickerCalendarGridView view="month" />
        <DatePickerCalendarGridView view="year" />
      </DatePickerBase.Content>
    </DatePickerBase.Positioner>
  </Portal>
</DatePickerBase.Root>
