<script setup lang="ts">
import { onMounted, ref, type PropType } from "vue";
import type { DatePickerRootProps, DateValue } from "@ark-ui/vue/date-picker";
import { datePickerVariants } from "@ark-preset/core";
import { DatePickerBase } from "./date-picker.base";
import DatePickerCalendarGridView from "./date-picker-calendar-grid-view.vue";

defineProps({
  label: { type: String, default: undefined },
  placeholder: { type: String, default: undefined },
  clearable: { type: Boolean, default: false },
  error: { type: Boolean, default: false },
  selectionMode: {
    type: String as PropType<NonNullable<DatePickerRootProps["selectionMode"]>>,
    default: "single",
  },
  positioning: {
    type: Object as PropType<DatePickerRootProps["positioning"]>,
    default: undefined,
  },
});

const styles = datePickerVariants();

const fmt = (d: DateValue) =>
  d.toDate("UTC").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

// Teleported content is not server-rendered; mount it on the client to avoid hydration mismatches.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
</script>

<template>
  <DatePickerBase.Root
    :selection-mode="selectionMode"
    :positioning="{ placement: 'bottom-end', ...positioning }"
  >
    <DatePickerBase.Label v-if="label" :error="error">{{ label }}</DatePickerBase.Label>
    <DatePickerBase.Control :error="error">
      <template v-if="selectionMode === 'single'">
        <DatePickerBase.Input :placeholder="placeholder" :error="error" />
        <DatePickerBase.ClearTrigger v-if="clearable">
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
        </DatePickerBase.ClearTrigger>
        <DatePickerBase.Trigger>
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
            <path
              d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"
            />
            <path d="M16 3v4" />
            <path d="M8 3v4" />
            <path d="M4 11h16" />
            <path d="M11 15h1" />
            <path d="M12 15v3" />
            <title>Calendar</title>
          </svg>
        </DatePickerBase.Trigger>
      </template>
      <template v-else-if="selectionMode === 'range'">
        <DatePickerBase.Input placeholder="Start date" :error="error" :index="0" />
        <span class="text-sm text-muted-foreground select-none hidden sm:inline-block">—</span>
        <DatePickerBase.Input placeholder="End date" :error="error" :index="1" />
        <div class="flex items-center gap-1">
          <DatePickerBase.ClearTrigger v-if="clearable">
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
          </DatePickerBase.ClearTrigger>
          <DatePickerBase.Trigger>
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
              <path
                d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"
              />
              <path d="M16 3v4" />
              <path d="M8 3v4" />
              <path d="M4 11h16" />
              <path d="M11 15h1" />
              <path d="M12 15v3" />
              <title>Calendar</title>
            </svg>
          </DatePickerBase.Trigger>
        </div>
      </template>
      <DatePickerBase.Context v-else-if="selectionMode === 'multiple'" v-slot="ctx">
        <div :class="styles.selectedValue()">
          <template v-if="ctx.value.length > 0">
            <span
              v-for="(date, index) in ctx.value"
              :key="index"
              :class="styles.selectedValueTag()"
            >
              {{ fmt(date) }}
              <button
                type="button"
                :class="styles.selectedValueRemove()"
                :aria-label="`Remove ${fmt(date)}`"
                @click="ctx.setValue(ctx.value.filter((_, i) => i !== index))"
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
          </template>
          <span v-else :class="styles.selectedValuePlaceholder()">
            {{ placeholder || "Select dates..." }}
          </span>
        </div>
        <DatePickerBase.ClearTrigger v-if="clearable">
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
        </DatePickerBase.ClearTrigger>
        <DatePickerBase.Trigger>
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
            <path
              d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"
            />
            <path d="M16 3v4" />
            <path d="M8 3v4" />
            <path d="M4 11h16" />
            <path d="M11 15h1" />
            <path d="M12 15v3" />
            <title>Calendar</title>
          </svg>
        </DatePickerBase.Trigger>
      </DatePickerBase.Context>
    </DatePickerBase.Control>
    <Teleport v-if="mounted" to="body">
      <DatePickerBase.Positioner>
        <DatePickerBase.Content>
          <DatePickerCalendarGridView view="day" />
          <DatePickerCalendarGridView view="month" />
          <DatePickerCalendarGridView view="year" />
        </DatePickerBase.Content>
      </DatePickerBase.Positioner>
    </Teleport>
  </DatePickerBase.Root>
</template>
