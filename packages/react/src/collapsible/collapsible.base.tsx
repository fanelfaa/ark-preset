"use client";

import { Collapsible as ArkCollapsible } from "@ark-ui/react/collapsible";
import { collapsibleVariants } from "@ark-preset/core";

const styles = collapsibleVariants();

function Root({ className, ...props }: ArkCollapsible.RootProps) {
  return <ArkCollapsible.Root className={styles.root({ className })} {...props} />;
}

function RootProvider({ className, ...props }: ArkCollapsible.RootProviderProps) {
  return <ArkCollapsible.RootProvider className={styles.root({ className })} {...props} />;
}

function Trigger({ className, ...props }: ArkCollapsible.TriggerProps) {
  return <ArkCollapsible.Trigger className={styles.trigger({ className })} {...props} />;
}

function Content({ className, ...props }: ArkCollapsible.ContentProps) {
  return <ArkCollapsible.Content className={styles.content({ className })} {...props} />;
}

function Indicator({ className, ...props }: ArkCollapsible.IndicatorProps) {
  return <ArkCollapsible.Indicator className={styles.indicator({ className })} {...props} />;
}

export const Collapsible = { Root, RootProvider, Trigger, Content, Indicator };
