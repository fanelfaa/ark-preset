<script lang="ts">
  import { DatePicker, type DatePickerTableProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { class: className, children, ...rest }: DatePickerTableProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.Table class={styles.table({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.Table>
