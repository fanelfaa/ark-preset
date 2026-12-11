import { Carousel } from "@ark-ui/svelte/carousel";
import CarouselRoot from "./carousel-root.base.svelte";
import CarouselRootProvider from "./carousel-root-provider.base.svelte";
import CarouselControl from "./carousel-control.base.svelte";
import CarouselItemGroup from "./carousel-item-group.base.svelte";
import CarouselItem from "./carousel-item.base.svelte";
import CarouselPrevTrigger from "./carousel-prev-trigger.base.svelte";
import CarouselNextTrigger from "./carousel-next-trigger.base.svelte";
import CarouselIndicatorGroup from "./carousel-indicator-group.base.svelte";
import CarouselIndicator from "./carousel-indicator.base.svelte";
import CarouselAutoplayTrigger from "./carousel-autoplay-trigger.base.svelte";
import CarouselProgressText from "./carousel-progress-text.base.svelte";

export const CarouselBase = {
  Root: CarouselRoot,
  RootProvider: CarouselRootProvider,
  Control: CarouselControl,
  ItemGroup: CarouselItemGroup,
  Item: CarouselItem,
  PrevTrigger: CarouselPrevTrigger,
  NextTrigger: CarouselNextTrigger,
  IndicatorGroup: CarouselIndicatorGroup,
  Indicator: CarouselIndicator,
  AutoplayTrigger: CarouselAutoplayTrigger,
  ProgressText: CarouselProgressText,
  AutoplayIndicator: Carousel.AutoplayIndicator,
};
