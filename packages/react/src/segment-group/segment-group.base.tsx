"use client";

import { createContext, useContext } from "react";
import { SegmentGroup as ArkSegmentGroup } from "@ark-ui/react/segment-group";
import { segmentGroupVariants, labelVariants, type SegmentGroupVariants } from "@ark-preset/core";

type SegmentGroupVariantContextValue = Pick<SegmentGroupVariants, "variant" | "orientation">;

const SegmentGroupVariantContext = createContext<SegmentGroupVariantContextValue>({});

const useSegmentGroupVariant = () => useContext(SegmentGroupVariantContext);

const styles = segmentGroupVariants();

function Root({
  className,
  variant,
  orientation,
  ...props
}: ArkSegmentGroup.RootProps & SegmentGroupVariants) {
  return (
    <SegmentGroupVariantContext.Provider value={{ variant, orientation }}>
      <ArkSegmentGroup.Root
        className={styles.root({ className, variant, orientation })}
        orientation={orientation}
        {...props}
      />
    </SegmentGroupVariantContext.Provider>
  );
}

function RootProvider({
  className,
  variant,
  orientation,
  ...props
}: ArkSegmentGroup.RootProviderProps & SegmentGroupVariants) {
  return (
    <SegmentGroupVariantContext.Provider value={{ variant, orientation }}>
      <ArkSegmentGroup.RootProvider
        className={styles.root({ className, variant, orientation })}
        {...props}
      />
    </SegmentGroupVariantContext.Provider>
  );
}

function Label({ className, ...props }: ArkSegmentGroup.LabelProps) {
  return <ArkSegmentGroup.Label className={labelVariants({ className })} {...props} />;
}

function Item({
  className,
  variant,
  orientation,
  ...props
}: ArkSegmentGroup.ItemProps & SegmentGroupVariants) {
  const ctx = useSegmentGroupVariant();
  return (
    <ArkSegmentGroup.Item
      className={styles.item({
        className,
        variant: variant ?? ctx.variant,
        orientation: orientation ?? ctx.orientation,
      })}
      {...props}
    />
  );
}

function ItemText({ className, ...props }: ArkSegmentGroup.ItemTextProps) {
  return <ArkSegmentGroup.ItemText className={styles.itemText({ className })} {...props} />;
}

function ItemControl({ className, ...props }: ArkSegmentGroup.ItemControlProps) {
  return <ArkSegmentGroup.ItemControl className={styles.itemControl({ className })} {...props} />;
}

const ItemHiddenInput = ArkSegmentGroup.ItemHiddenInput;

function Indicator({
  className,
  variant,
  orientation,
  ...props
}: ArkSegmentGroup.IndicatorProps & SegmentGroupVariants) {
  const ctx = useSegmentGroupVariant();
  return (
    <ArkSegmentGroup.Indicator
      className={styles.indicator({
        className,
        variant: variant ?? ctx.variant,
        orientation: orientation ?? ctx.orientation,
      })}
      {...props}
    />
  );
}

export const SegmentGroup = {
  Root,
  RootProvider,
  Label,
  Item,
  ItemText,
  ItemControl,
  ItemHiddenInput,
  Indicator,
};

export { SegmentGroupVariantContext, useSegmentGroupVariant };
