<script lang="ts">
  import { DatePicker, type DatePickerTableHeaderProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerTableHeaderProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.TableHeader bind:ref class={styles.tableHeader({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.TableHeader>
