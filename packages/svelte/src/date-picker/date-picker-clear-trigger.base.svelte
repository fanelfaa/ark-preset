<script lang="ts">
  import { DatePicker, type DatePickerClearTriggerProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerClearTriggerProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.ClearTrigger bind:ref class={styles.clearTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.ClearTrigger>
