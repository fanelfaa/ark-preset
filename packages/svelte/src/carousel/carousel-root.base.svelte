<script lang="ts">
  import { Carousel, type CarouselRootProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), page = $bindable(), class: className, children, ...rest }: CarouselRootProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.Root bind:ref bind:page class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.Root>
