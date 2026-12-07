<script setup lang="ts">
import { CheckboxBase } from "./checkbox.base";
</script>

<template>
  <CheckboxBase.Control>
    <CheckboxBase.Indicator>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-3.5"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </CheckboxBase.Indicator>
    <CheckboxBase.Indicator indeterminate>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="size-3.5"
      >
        <path d="M5 12h14" />
      </svg>
    </CheckboxBase.Indicator>
  </CheckboxBase.Control>
  <CheckboxBase.HiddenInput />
</template>
