<script lang="ts">
  import { DatePicker, type DatePickerTableCellTriggerProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerTableCellTriggerProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.TableCellTrigger bind:ref class={styles.tableCellTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.TableCellTrigger>
