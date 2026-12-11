<script lang="ts">
  import { DatePicker, type DatePickerRootProps } from "@ark-ui/svelte/date-picker";
  import type { ClassValue } from "tailwind-variants";
  import { datePickerVariants } from "@ark-preset/core";

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    view = $bindable(),
    focusedValue = $bindable(),
    class: className,
    children,
    ...rest
  }: DatePickerRootProps = $props();

  const styles = datePickerVariants();
</script>

<DatePicker.Root
  bind:ref
  bind:value
  bind:open
  bind:view
  bind:focusedValue
  class={styles.root({ class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</DatePicker.Root>
