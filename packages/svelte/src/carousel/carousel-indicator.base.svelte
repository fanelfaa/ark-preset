<script lang="ts">
  import { Carousel, type CarouselIndicatorProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselIndicatorProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.Indicator bind:ref class={styles.indicator({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.Indicator>
