import type { ListboxVariants } from "@ark-preset/core";

export const listboxOrientationKey = Symbol("listbox-orientation");
export type ListboxOrientationGetter = () => ListboxVariants["orientation"];
