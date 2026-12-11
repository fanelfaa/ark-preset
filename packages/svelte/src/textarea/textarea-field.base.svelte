<script lang="ts">
  import { Field, type FieldTextareaProps } from "@ark-ui/svelte/field";
  import type { ClassValue } from "tailwind-variants";
  import { textareaVariants } from "@ark-preset/core";

  interface Props extends FieldTextareaProps {
    error?: boolean;
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    error,
    ...rest
  }: Props = $props();

  const styles = textareaVariants();
</script>

<Field.Textarea
  bind:ref
  bind:value
  class={styles.textarea({ error, class: className as ClassValue })}
  {...rest}
/>
