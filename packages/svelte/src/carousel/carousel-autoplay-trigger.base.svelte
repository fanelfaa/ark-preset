<script lang="ts">
  import { Carousel, type CarouselAutoplayTriggerProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselAutoplayTriggerProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.AutoplayTrigger bind:ref class={styles.autoplayTrigger({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.AutoplayTrigger>
