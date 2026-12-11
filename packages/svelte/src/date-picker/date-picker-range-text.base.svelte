<script lang="ts">
  import { DatePicker, type DatePickerRangeTextProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerRangeTextProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.RangeText bind:ref class={styles.rangeText({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.RangeText>
