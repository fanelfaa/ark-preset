"use client";

import { createContext, useContext } from "react";
import { RatingGroup as ArkRatingGroup } from "@ark-ui/react/rating-group";
import { ratingGroupVariants, labelVariants, type RatingGroupVariants } from "@ark-preset/core";

type RatingGroupVariantContextValue = Pick<RatingGroupVariants, "size" | "orientation">;

const RatingGroupVariantContext = createContext<RatingGroupVariantContextValue>({});

const useRatingGroupVariant = () => useContext(RatingGroupVariantContext);

const styles = ratingGroupVariants();

function Root({
  className,
  size,
  orientation,
  ...props
}: ArkRatingGroup.RootProps & RatingGroupVariants) {
  return (
    <RatingGroupVariantContext.Provider value={{ size, orientation }}>
      <ArkRatingGroup.Root className={styles.root({ className, size, orientation })} {...props} />
    </RatingGroupVariantContext.Provider>
  );
}

function RootProvider({
  className,
  size,
  orientation,
  ...props
}: ArkRatingGroup.RootProviderProps & RatingGroupVariants) {
  return (
    <RatingGroupVariantContext.Provider value={{ size, orientation }}>
      <ArkRatingGroup.RootProvider
        className={styles.root({ className, size, orientation })}
        {...props}
      />
    </RatingGroupVariantContext.Provider>
  );
}

function Label({ className, ...props }: ArkRatingGroup.LabelProps) {
  return <ArkRatingGroup.Label className={labelVariants({ className })} {...props} />;
}

function Control({ className, ...props }: ArkRatingGroup.ControlProps) {
  return <ArkRatingGroup.Control className={styles.control({ className })} {...props} />;
}

function Item({
  className,
  size,
  orientation,
  ...props
}: ArkRatingGroup.ItemProps & RatingGroupVariants) {
  const ctx = useRatingGroupVariant();
  return (
    <ArkRatingGroup.Item
      className={styles.item({
        className,
        size: size ?? ctx.size,
        orientation: orientation ?? ctx.orientation,
      })}
      {...props}
    />
  );
}

const ItemContext = ArkRatingGroup.ItemContext;

const Context = ArkRatingGroup.Context;

const HiddenInput = ArkRatingGroup.HiddenInput;

export const RatingGroup = {
  Root,
  RootProvider,
  Label,
  Control,
  Item,
  ItemContext,
  Context,
  HiddenInput,
};

export { RatingGroupVariantContext, useRatingGroupVariant };
