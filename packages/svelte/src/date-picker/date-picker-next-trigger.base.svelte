<script lang="ts">
  import { DatePicker, type DatePickerNextTriggerProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerNextTriggerProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.NextTrigger bind:ref class={styles.navTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.NextTrigger>
