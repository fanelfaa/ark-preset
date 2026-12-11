<script lang="ts">
  import { Field, type FieldHelperTextProps } from "@ark-ui/svelte/field";
  import type { ClassValue } from "tailwind-variants";
  import { inputVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: FieldHelperTextProps = $props();

  const styles = inputVariants();
</script>

<Field.HelperText bind:ref class={styles.description({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Field.HelperText>
