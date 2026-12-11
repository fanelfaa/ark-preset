<script lang="ts">
  import { Carousel, type CarouselItemProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselItemProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.Item bind:ref class={styles.item({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.Item>
