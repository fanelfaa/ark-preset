<script lang="ts">
  import { Carousel, type CarouselPrevTriggerProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselPrevTriggerProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.PrevTrigger bind:ref class={styles.prevTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.PrevTrigger>
