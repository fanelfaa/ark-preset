<script lang="ts">
  import { Carousel, type CarouselRootProviderProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselRootProviderProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.RootProvider bind:ref class={styles.root({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.RootProvider>
