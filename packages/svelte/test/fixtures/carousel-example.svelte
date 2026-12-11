<script lang="ts">
  import {
    Carousel,
    CarouselControl,
    CarouselItemGroup,
    CarouselItem,
    CarouselPrevTrigger,
    CarouselNextTrigger,
    CarouselIndicatorGroup,
    CarouselIndicator,
  } from "../../src/carousel";
</script>

<Carousel slideCount={2}>
  <CarouselControl>
    <CarouselPrevTrigger>Prev</CarouselPrevTrigger>
    <CarouselItemGroup>
      <CarouselItem index={0}>Slide 1</CarouselItem>
      <CarouselItem index={1}>Slide 2</CarouselItem>
    </CarouselItemGroup>
    <CarouselNextTrigger>Next</CarouselNextTrigger>
  </CarouselControl>
  <CarouselIndicatorGroup>
    <CarouselIndicator index={0} />
    <CarouselIndicator index={1} />
  </CarouselIndicatorGroup>
</Carousel>
