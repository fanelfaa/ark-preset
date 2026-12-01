"use client";

import { Carousel as ArkCarousel } from "@ark-ui/react/carousel";
import { carouselVariants } from "@ark-preset/core";

const styles = carouselVariants();

function Root({ className, ...props }: ArkCarousel.RootProps) {
  return <ArkCarousel.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkCarousel.RootProviderProps) {
  return <ArkCarousel.RootProvider className={styles.root({ className })} {...props} />;
}

function Control({ className, ...props }: ArkCarousel.ControlProps) {
  return <ArkCarousel.Control className={styles.control({ className })} {...props} />;
}

function ItemGroup({ className, ...props }: ArkCarousel.ItemGroupProps) {
  return <ArkCarousel.ItemGroup className={styles.itemGroup({ className })} {...props} />;
}

function Item({ className, ...props }: ArkCarousel.ItemProps) {
  return <ArkCarousel.Item className={styles.item({ className })} {...props} />;
}

function PrevTrigger({ className, ...props }: ArkCarousel.PrevTriggerProps) {
  return <ArkCarousel.PrevTrigger className={styles.prevTrigger({ className })} {...props} />;
}

function NextTrigger({ className, ...props }: ArkCarousel.NextTriggerProps) {
  return <ArkCarousel.NextTrigger className={styles.nextTrigger({ className })} {...props} />;
}

function IndicatorGroup({ className, ...props }: ArkCarousel.IndicatorGroupProps) {
  return <ArkCarousel.IndicatorGroup className={styles.indicatorGroup({ className })} {...props} />;
}

function Indicator({ className, ...props }: ArkCarousel.IndicatorProps) {
  return <ArkCarousel.Indicator className={styles.indicator({ className })} {...props} />;
}

function AutoplayTrigger({ className, ...props }: ArkCarousel.AutoplayTriggerProps) {
  return (
    <ArkCarousel.AutoplayTrigger className={styles.autoplayTrigger({ className })} {...props} />
  );
}

function ProgressText({ className, ...props }: ArkCarousel.ProgressTextProps) {
  return <ArkCarousel.ProgressText className={styles.progressText({ className })} {...props} />;
}

const AutoplayIndicator = ArkCarousel.AutoplayIndicator;

export const Carousel = {
  Root,
  RootProvider,
  Control,
  ItemGroup,
  Item,
  PrevTrigger,
  NextTrigger,
  IndicatorGroup,
  Indicator,
  AutoplayTrigger,
  ProgressText,
  AutoplayIndicator,
};
