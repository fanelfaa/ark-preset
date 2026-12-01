"use client";

import { RadioGroup as ArkRadioGroup } from "@ark-ui/react/radio-group";
import { radioGroupVariants, type RadioGroupVariants } from "@ark-preset/core";
import { RadioGroup as RadioGroupBase } from "./radio-group.base";

function RadioGroup({
  className,
  orientation,
  children,
  ...props
}: ArkRadioGroup.RootProps & RadioGroupVariants) {
  return (
    <RadioGroupBase.Root className={className} orientation={orientation} {...props}>
      <RadioGroupBase.Indicator />
      {children}
    </RadioGroupBase.Root>
  );
}

function RadioGroupItem({ className, children, ...props }: ArkRadioGroup.ItemProps) {
  return (
    <RadioGroupBase.Item className={className} {...props}>
      <RadioGroupBase.ItemControl />
      <RadioGroupBase.ItemText>{children}</RadioGroupBase.ItemText>
      <RadioGroupBase.ItemHiddenInput />
    </RadioGroupBase.Item>
  );
}

export { RadioGroup, RadioGroupItem, RadioGroupBase, radioGroupVariants, type RadioGroupVariants };
