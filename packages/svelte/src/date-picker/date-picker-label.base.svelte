<script lang="ts">
  import { DatePicker, type DatePickerLabelProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  interface Props extends DatePickerLabelProps {
    error?: boolean;
  }

  let { ref = $bindable(null), error, class: className, children, ...rest }: Props = $props();
</script>

<DatePicker.Label bind:ref class={labelVariants({ error, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</DatePicker.Label>
