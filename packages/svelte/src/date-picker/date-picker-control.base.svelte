<script lang="ts">
  import { DatePicker, type DatePickerControlProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  interface Props extends DatePickerControlProps {
    error?: boolean;
  }

  let { ref = $bindable(null), error, class: className, children, ...rest }: Props = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.Control bind:ref class={styles.control({ error, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.Control>
