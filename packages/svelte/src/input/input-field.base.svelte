<script lang="ts">
  import { Field, type FieldInputProps } from "@ark-ui/svelte/field";
  import type { ClassValue } from "tailwind-variants";
  import { inputVariants } from "@ark-preset/core";

  interface Props extends FieldInputProps {
    error?: boolean;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    error,
    class: className,
    ...rest
  }: Props = $props();

  const styles = inputVariants();
</script>

<Field.Input
  bind:ref
  bind:value
  class={styles.input({ error, class: className as ClassValue })}
  {...rest}
/>
