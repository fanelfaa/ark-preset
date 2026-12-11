<script lang="ts">
  import type { RatingGroupItemProps } from "@ark-ui/svelte/rating-group";
  import { ratingGroupVariants } from "@ark-preset/core";
  import { RatingGroupBase } from "./rating-group.base";

  let { index, ...rest }: Pick<RatingGroupItemProps, "index"> = $props();

  const styles = ratingGroupVariants();
</script>

<RatingGroupBase.Item {index} {...rest}>
  <RatingGroupBase.ItemContext>
    {#snippet render()}
      <span class={styles.itemIndicator()}>
        <!-- Background unfilled star -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-full"
        >
          <polygon
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          />
        </svg>
        <!-- Foreground filled star (hidden when not highlighted, clip-path for half) -->
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="absolute inset-0 size-full opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]"
        >
          <polygon
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          />
        </svg>
      </span>
    {/snippet}
  </RatingGroupBase.ItemContext>
</RatingGroupBase.Item>
