<script lang="ts">
  import { Field, type FieldLabelProps } from "@ark-ui/svelte/field";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: FieldLabelProps = $props();
</script>

<Field.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Field.Label>
