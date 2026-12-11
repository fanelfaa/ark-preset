<script lang="ts">
  import { DatePicker, type DatePickerTableCellProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerTableCellProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.TableCell bind:ref class={styles.tableCell({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.TableCell>
