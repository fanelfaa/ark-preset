<script lang="ts">
  import { DatePicker, type DatePickerViewControlProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerViewControlProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.ViewControl bind:ref class={styles.viewControl({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.ViewControl>
