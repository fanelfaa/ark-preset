<script lang="ts">
  import { Select, type SelectContentProps } from "@ark-ui/svelte/select";
  import type { ClassValue } from "tailwind-variants";
  import { selectVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: SelectContentProps = $props();

  const styles = selectVariants();
</script>

<Select.Content bind:ref class={styles.content({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Select.Content>
