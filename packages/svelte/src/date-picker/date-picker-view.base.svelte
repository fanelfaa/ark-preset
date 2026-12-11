<script lang="ts">
  import { DatePicker, type DatePickerViewProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerViewProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.View bind:ref class={styles.view({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.View>
