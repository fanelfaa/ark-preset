"use client";

import { RatingGroup as ArkRatingGroup } from "@ark-ui/react/rating-group";
import { ratingGroupVariants, type RatingGroupVariants } from "@ark-preset/core";
import { RatingGroup as RatingGroupBase } from "./rating-group.base";

const styles = ratingGroupVariants();

function RatingGroupItem({
  index,
  className,
  size,
  ...props
}: ArkRatingGroup.ItemProps & RatingGroupVariants) {
  return (
    <RatingGroupBase.Item index={index} className={styles.item({ className, size })} {...props}>
      <RatingGroupBase.ItemContext>
        {() => (
          <span className={styles.itemIndicator()}>
            {/* Background unfilled star */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-full"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            {/* Foreground filled star (hidden when not highlighted, clip-path for half) */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="absolute inset-0 size-full opacity-0 group-data-[highlighted]:opacity-100 group-data-[half]:[clip-path:inset(0_50%_0_0)]"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </span>
        )}
      </RatingGroupBase.ItemContext>
    </RatingGroupBase.Item>
  );
}

function RatingGroup({
  size,
  orientation,
  children,
  ...props
}: ArkRatingGroup.RootProps & RatingGroupVariants) {
  return (
    <RatingGroupBase.Root size={size} orientation={orientation} {...props}>
      {children}
      <RatingGroupBase.Context>
        {(context) => (
          <RatingGroupBase.Control>
            {context.items.map((item) => (
              <RatingGroupItem key={item} index={item} />
            ))}
            <RatingGroupBase.HiddenInput />
          </RatingGroupBase.Control>
        )}
      </RatingGroupBase.Context>
    </RatingGroupBase.Root>
  );
}

const RatingGroupLabel = RatingGroupBase.Label;
const RatingGroupControl = RatingGroupBase.Control;
const RatingGroupContext = RatingGroupBase.Context;
const RatingGroupHiddenInput = RatingGroupBase.HiddenInput;

export {
  RatingGroup,
  RatingGroupItem,
  RatingGroupLabel,
  RatingGroupControl,
  RatingGroupContext,
  RatingGroupHiddenInput,
  RatingGroupBase,
  ratingGroupVariants,
  type RatingGroupVariants,
};
