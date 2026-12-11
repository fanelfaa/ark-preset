<script lang="ts">
  import { Carousel, type CarouselControlProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselControlProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.Control bind:ref class={styles.control({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.Control>
