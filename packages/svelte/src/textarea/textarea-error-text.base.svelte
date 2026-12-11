<script lang="ts">
  import { Field, type FieldErrorTextProps } from "@ark-ui/svelte/field";
  import type { ClassValue } from "tailwind-variants";
  import { textareaVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: FieldErrorTextProps = $props();

  const styles = textareaVariants();
</script>

<Field.ErrorText bind:ref class={styles.error({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Field.ErrorText>
