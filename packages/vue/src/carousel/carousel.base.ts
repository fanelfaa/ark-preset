import { CarouselAutoplayIndicator } from "@ark-ui/vue/carousel";
import CarouselRoot from "./carousel-root.base.vue";
import CarouselRootProvider from "./carousel-root-provider.base.vue";
import CarouselControl from "./carousel-control.base.vue";
import CarouselItemGroup from "./carousel-item-group.base.vue";
import CarouselItem from "./carousel-item.base.vue";
import CarouselPrevTrigger from "./carousel-prev-trigger.base.vue";
import CarouselNextTrigger from "./carousel-next-trigger.base.vue";
import CarouselIndicatorGroup from "./carousel-indicator-group.base.vue";
import CarouselIndicator from "./carousel-indicator.base.vue";
import CarouselAutoplayTrigger from "./carousel-autoplay-trigger.base.vue";
import CarouselProgressText from "./carousel-progress-text.base.vue";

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
  AutoplayIndicator: CarouselAutoplayIndicator,
};
