"use client";

import { RadioGroup as ArkRadioGroup } from "@ark-ui/react/radio-group";
import { radioGroupVariants, labelVariants, type RadioGroupVariants } from "@ark-preset/core";

const styles = radioGroupVariants();

function Root({ className, orientation, ...props }: ArkRadioGroup.RootProps & RadioGroupVariants) {
  return (
    <ArkRadioGroup.Root
      className={styles.root({ className, orientation })}
      orientation={orientation}
      {...props}
    />
  );
}

function RootProvider({
  className,
  orientation,
  ...props
}: ArkRadioGroup.RootProviderProps & RadioGroupVariants) {
  return (
    <ArkRadioGroup.RootProvider className={styles.root({ className, orientation })} {...props} />
  );
}

function Label({ className, ...props }: ArkRadioGroup.LabelProps) {
  return <ArkRadioGroup.Label className={labelVariants({ className })} {...props} />;
}

function Item({ className, ...props }: ArkRadioGroup.ItemProps) {
  return <ArkRadioGroup.Item className={styles.item({ className })} {...props} />;
}

function ItemControl({ className, ...props }: ArkRadioGroup.ItemControlProps) {
  return <ArkRadioGroup.ItemControl className={styles.itemControl({ className })} {...props} />;
}

function ItemText({ className, ...props }: ArkRadioGroup.ItemTextProps) {
  return <ArkRadioGroup.ItemText className={styles.itemText({ className })} {...props} />;
}

const ItemHiddenInput = ArkRadioGroup.ItemHiddenInput;

function Indicator({ className, ...props }: ArkRadioGroup.IndicatorProps) {
  return <ArkRadioGroup.Indicator className={styles.itemIndicator({ className })} {...props} />;
}

export const RadioGroup = {
  Root,
  RootProvider,
  Label,
  Item,
  ItemControl,
  ItemText,
  Indicator,
  ItemHiddenInput,
};
