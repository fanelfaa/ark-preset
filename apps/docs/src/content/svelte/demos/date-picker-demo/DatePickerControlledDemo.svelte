<script lang="ts">
  import { DatePicker } from "@ark-preset/svelte";
  import type { DateValue } from "@ark-ui/svelte/date-picker";

  let value = $state<DateValue[]>([]);
</script>

<DatePicker bind:value label="Select date" />
