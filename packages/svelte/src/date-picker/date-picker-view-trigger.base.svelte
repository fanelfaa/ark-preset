<script lang="ts">
  import { DatePicker, type DatePickerViewTriggerProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerViewTriggerProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.ViewTrigger bind:ref class={styles.viewTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.ViewTrigger>
