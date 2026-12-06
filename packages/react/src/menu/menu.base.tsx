"use client";

import { Menu as ArkMenu } from "@ark-ui/react/menu";
import { buttonVariants, menuVariants, type ButtonVariants } from "@ark-preset/core";

const styles = menuVariants();

const Root = ArkMenu.Root;
const RootProvider = ArkMenu.RootProvider;
const RadioItemGroup = ArkMenu.RadioItemGroup;

function Trigger({ className, variant, size, ...props }: ArkMenu.TriggerProps & ButtonVariants) {
  return <ArkMenu.Trigger className={buttonVariants({ variant, size, className })} {...props} />;
}

function Indicator({ className, ...props }: ArkMenu.IndicatorProps) {
  return <ArkMenu.Indicator className={styles.indicator({ className })} {...props} />;
}

function Positioner({ className, ...props }: ArkMenu.PositionerProps) {
  return <ArkMenu.Positioner className={styles.positioner({ className })} {...props} />;
}

function Arrow({ className, ...props }: ArkMenu.ArrowProps) {
  return <ArkMenu.Arrow className={styles.arrow({ className })} {...props} />;
}

function ArrowTip({ className, ...props }: ArkMenu.ArrowTipProps) {
  return <ArkMenu.ArrowTip className={styles.arrowTip({ className })} {...props} />;
}

function Separator({ className, ...props }: ArkMenu.SeparatorProps) {
  return <ArkMenu.Separator className={styles.separator({ className })} {...props} />;
}

function ContextTrigger({ className, ...props }: ArkMenu.ContextTriggerProps) {
  return <ArkMenu.ContextTrigger className={styles.contextTrigger({ className })} {...props} />;
}

function TriggerItem({ className, ...props }: ArkMenu.TriggerItemProps) {
  return <ArkMenu.TriggerItem className={styles.triggerItem({ className })} {...props} />;
}

function Content({ className, ...props }: ArkMenu.ContentProps) {
  return <ArkMenu.Content className={styles.content({ className })} {...props} />;
}

function Item({ className, ...props }: ArkMenu.ItemProps) {
  return <ArkMenu.Item className={styles.item({ className })} {...props} />;
}

function ItemText({ className, ...props }: ArkMenu.ItemTextProps) {
  return <ArkMenu.ItemText className={styles.itemText({ className })} {...props} />;
}

function ItemIndicator({ className, ...props }: ArkMenu.ItemIndicatorProps) {
  return <ArkMenu.ItemIndicator className={styles.itemIndicator({ className })} {...props} />;
}

function CheckboxItem({ className, ...props }: ArkMenu.CheckboxItemProps) {
  return <ArkMenu.CheckboxItem className={styles.checkboxItem({ className })} {...props} />;
}

function RadioItem({ className, ...props }: ArkMenu.RadioItemProps) {
  return <ArkMenu.RadioItem className={styles.radioItem({ className })} {...props} />;
}

function ItemGroup({ className, ...props }: ArkMenu.ItemGroupProps) {
  return <ArkMenu.ItemGroup className={styles.itemGroup({ className })} {...props} />;
}

function ItemGroupLabel({ className, ...props }: ArkMenu.ItemGroupLabelProps) {
  return <ArkMenu.ItemGroupLabel className={styles.itemGroupLabel({ className })} {...props} />;
}

export const Menu = {
  Root,
  RootProvider,
  Trigger,
  RadioItemGroup,
  Indicator,
  Positioner,
  Arrow,
  ArrowTip,
  Separator,
  ContextTrigger,
  TriggerItem,
  Content,
  Item,
  ItemText,
  ItemIndicator,
  CheckboxItem,
  RadioItem,
  ItemGroup,
  ItemGroupLabel,
};
