"use client";

import { Tabs as ArkTabs } from "@ark-ui/react/tabs";
import { tabsVariants } from "@ark-preset/core";

const styles = tabsVariants();

function Root({ className, ...props }: ArkTabs.RootProps) {
  return <ArkTabs.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkTabs.RootProviderProps) {
  return <ArkTabs.RootProvider className={styles.root({ className })} {...props} />;
}

function List({ className, ...props }: ArkTabs.ListProps) {
  return <ArkTabs.List className={styles.list({ className })} {...props} />;
}

function Trigger({ className, ...props }: ArkTabs.TriggerProps) {
  return <ArkTabs.Trigger className={styles.trigger({ className })} {...props} />;
}

function Content({ className, ...props }: ArkTabs.ContentProps) {
  return <ArkTabs.Content className={styles.content({ className })} {...props} />;
}

function Indicator({ className, ...props }: ArkTabs.IndicatorProps) {
  return <ArkTabs.Indicator className={styles.indicator({ className })} {...props} />;
}

export const Tabs = {
  Root,
  RootProvider,
  List,
  Trigger,
  Content,
  Indicator,
};
