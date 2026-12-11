<script lang="ts">
  import { ToggleGroup, type ToggleGroupItemProps } from "@ark-ui/svelte/toggle-group";
  import type { ClassValue } from "tailwind-variants";
  import { toggleGroupVariants, type ToggleGroupVariants } from "@ark-preset/core";

  interface Props extends ToggleGroupItemProps {
    size?: ToggleGroupVariants["size"];
  }

  let { ref = $bindable(null), size, class: className, children, ...rest }: Props = $props();

  const styles = toggleGroupVariants();
</script>

<ToggleGroup.Item bind:ref class={styles.item({ size, class: className as ClassValue })} {...rest}>
  {@render children?.()}
</ToggleGroup.Item>
