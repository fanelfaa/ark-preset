<script lang="ts">
  import { Carousel, type CarouselItemGroupProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselItemGroupProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.ItemGroup bind:ref class={styles.itemGroup({ class: className as ClassValue })} {...rest}>
  {@render children?.()}
</Carousel.ItemGroup>
