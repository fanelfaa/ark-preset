<script lang="ts">
  import { Carousel, type CarouselProgressTextProps } from "@ark-ui/svelte/carousel";
  import type { ClassValue } from "tailwind-variants";
  import { carouselVariants } from "@ark-preset/core";

  let { ref = $bindable(null), class: className, children, ...rest }: CarouselProgressTextProps = $props();

  const styles = carouselVariants();
</script>

<Carousel.ProgressText bind:ref class={styles.progressText({ class: className as ClassValue })} {...rest} {children} />
