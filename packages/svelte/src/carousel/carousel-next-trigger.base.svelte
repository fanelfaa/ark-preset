<script lang="ts">
  import { Carousel, type CarouselNextTriggerProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselNextTriggerProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.NextTrigger bind:ref class={styles.nextTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.NextTrigger>
