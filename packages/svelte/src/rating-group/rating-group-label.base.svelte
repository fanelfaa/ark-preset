<script lang="ts">
  import { RatingGroup, type RatingGroupLabelProps } from "@ark-ui/svelte/rating-group";
  import type { ClassValue } from "tailwind-variants";
  import { labelVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RatingGroupLabelProps = $props();
</script>

<RatingGroup.Label bind:ref class={labelVariants({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RatingGroup.Label>
