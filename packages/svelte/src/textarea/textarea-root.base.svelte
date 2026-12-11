<script lang="ts">
  import { Field, type FieldRootProps } from "@ark-ui/svelte/field";
  import type { ClassValue } from "tailwind-variants";
  import { textareaVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: FieldRootProps = $props();

  const styles = textareaVariants();
</script>

<Field.Root bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Field.Root>
