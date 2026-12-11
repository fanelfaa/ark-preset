<script lang="ts">
  import { setContext } from "svelte";
  import { RatingGroup, type RatingGroupRootProps } from "@ark-ui/svelte/rating-group";
  import type { ClassValue } from "tailwind-variants";
  import { ratingGroupVariants, type RatingGroupVariants } from "@ark-preset/core";
  import { ratingGroupVariantKey, type RatingGroupVariantContext } from "./rating-group-context";

  interface Props extends RatingGroupRootProps {
    size?: RatingGroupVariants["size"];
    orientation?: RatingGroupVariants["orientation"];
  }

  let {
    ref = $bindable(null),
    value = $bindable(),
    size,
    orientation,
    class: className,
    children,
    ...rest
  }: Props = $props();

  setContext<() => RatingGroupVariantContext>(ratingGroupVariantKey, () => ({
    size,
    orientation,
  }));

  const styles = ratingGroupVariants();
</script>

<RatingGroup.Root
  bind:ref
  bind:value
  class={styles.root({ size, orientation, class: className as ClassValue })}
  {...rest}
>
  {@render children?.()}
</RatingGroup.Root>
