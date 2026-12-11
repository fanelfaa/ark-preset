<script lang="ts">
  import { DatePicker, type DatePickerInputProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  interface Props extends DatePickerInputProps {
    error?: boolean;
  }

  let { ref = $bindable(null), error, class: className, ...rest }: Props = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.Input bind:ref class={styles.input({ error, class: className as ClassValue })} {...rest} />
