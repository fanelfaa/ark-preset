<script lang="ts">
  import { Carousel, type CarouselIndicatorGroupProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselIndicatorGroupProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.IndicatorGroup bind:ref class={styles.indicatorGroup({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.IndicatorGroup>
