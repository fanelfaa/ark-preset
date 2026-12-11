<script lang="ts">
  import { DatePicker, type DatePickerTriggerProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerTriggerProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.Trigger bind:ref class={styles.trigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.Trigger>
