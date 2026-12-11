<script lang="ts">
  import { getContext } from "svelte";
  import { RatingGroup, type RatingGroupItemProps } from "@ark-ui/svelte/rating-group";
  import type { ClassValue } from "tailwind-variants";
  import { ratingGroupVariants, type RatingGroupVariants } from "@ark-preset/core";
  import { ratingGroupVariantKey, type RatingGroupVariantContext } from "./rating-group-context";

  interface Props extends RatingGroupItemProps {
    size?: RatingGroupVariants["size"];
    orientation?: RatingGroupVariants["orientation"];
  }

  let {
    ref = $bindable(null),
    size,
    orientation,
    class: className,
    children,
    ...rest
  }: Props = $props();

  const ctx = getContext<(() => RatingGroupVariantContext) | undefined>(ratingGroupVariantKey)?.();
  const styles = ratingGroupVariants();
</script>

<RatingGroup.Item
  bind:ref
  class={styles.item({
    size: size ?? ctx?.size,
    orientation: orientation ?? ctx?.orientation,
    class: className as ClassValue,
  })}
  {...rest}
>
  {@render children?.()}
</RatingGroup.Item>
