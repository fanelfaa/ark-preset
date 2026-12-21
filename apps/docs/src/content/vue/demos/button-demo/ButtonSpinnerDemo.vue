<script setup lang="ts">
import { Button } from "@ark-preset/vue";
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center gap-4">
      <Button disabled variant="outline" size="icon">
        <span
          class="inline-block size-5 animate-spin text-muted-foreground shrink-0"
          role="status"
          aria-label="Loading"
        >
          <svg
            class="block size-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      </Button>
      <Button disabled variant="outline">
        <span
          class="inline-block size-5 animate-spin text-muted-foreground shrink-0"
          role="status"
          aria-label="Loading"
          data-icon="inline-start"
        >
          <svg
            class="block size-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
        Loading...
      </Button>
      <Button disabled variant="outline">
        Saving
        <span
          class="inline-block size-5 animate-spin text-muted-foreground shrink-0"
          role="status"
          aria-label="Loading"
          data-icon="inline-end"
        >
          <svg
            class="block size-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      </Button>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <Button disabled emphasis class="[&_[role=status]]:text-inherit" size="icon">
        <span
          class="inline-block size-5 animate-spin text-muted-foreground shrink-0"
          role="status"
          aria-label="Loading"
        >
          <svg
            class="block size-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      </Button>
      <Button disabled emphasis class="[&_[role=status]]:text-inherit">
        <span
          class="inline-block size-5 animate-spin text-muted-foreground shrink-0"
          role="status"
          aria-label="Loading"
          data-icon="inline-start"
        >
          <svg
            class="block size-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
        Loading...
      </Button>
      <Button disabled emphasis class="[&_[role=status]]:text-inherit">
        Saving
        <span
          class="inline-block size-5 animate-spin text-muted-foreground shrink-0"
          role="status"
          aria-label="Loading"
          data-icon="inline-end"
        >
          <svg
            class="block size-full"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              class="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              stroke-width="4"
            />
            <path
              class="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      </Button>
    </div>
  </div>
</template>
