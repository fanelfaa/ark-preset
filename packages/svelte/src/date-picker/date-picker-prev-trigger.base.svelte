<script lang="ts">
  import { DatePicker, type DatePickerPrevTriggerProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerPrevTriggerProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.PrevTrigger bind:ref class={styles.navTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.PrevTrigger>
