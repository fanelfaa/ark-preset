"use client";

import { toggleGroupVariants, type ToggleGroupVariants } from "@ark-preset/core";
import { ToggleGroup as ToggleGroupBase } from "./toggle-group.base";

const ToggleGroup = ToggleGroupBase.Root;
const ToggleGroupItem = ToggleGroupBase.Item;

export {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupBase,
  toggleGroupVariants,
  type ToggleGroupVariants,
};
