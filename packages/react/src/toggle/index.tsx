"use client";

import { toggleVariants, type ToggleVariants } from "@ark-preset/core";
import { Toggle as ToggleBase } from "./toggle.base";

const Toggle = ToggleBase.Root;
const ToggleIndicator = ToggleBase.Indicator;

export { Toggle, ToggleIndicator, ToggleBase, toggleVariants, type ToggleVariants };
