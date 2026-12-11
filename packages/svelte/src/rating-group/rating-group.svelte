<script lang="ts">
  import type { RatingGroupRootProps } from "@ark-ui/svelte/rating-group";
  import { RatingGroupBase } from "./rating-group.base";
  import RatingGroupItem from "./rating-group-item.svelte";

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    ...rest
  }: RatingGroupRootProps = $props();
</script>

<RatingGroupBase.Root bind:ref bind:value {...rest}>
  {@render children?.()}
  <RatingGroupBase.Context>
    {#snippet render(api)}
      <RatingGroupBase.Control>
        {#each api().items as item (item)}
          <RatingGroupItem index={item} />
        {/each}
        <RatingGroupBase.HiddenInput />
      </RatingGroupBase.Control>
    {/snippet}
  </RatingGroupBase.Context>
</RatingGroupBase.Root>
