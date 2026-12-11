<script lang="ts">
  import { RatingGroup, type RatingGroupControlProps } from "@ark-ui/svelte/rating-group";
  import type { ClassValue } from "tailwind-variants";
  import { ratingGroupVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: RatingGroupControlProps = $props();

  const styles = ratingGroupVariants();
</script>

<RatingGroup.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</RatingGroup.Control>
