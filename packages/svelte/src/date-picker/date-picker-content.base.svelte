<script lang="ts">
  import { DatePicker, type DatePickerContentProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: DatePickerContentProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.Content>
