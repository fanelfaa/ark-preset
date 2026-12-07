import type { InjectionKey, Ref } from "vue";
import type { ListboxVariants } from "@ark-preset/core";

export const listboxOrientationKey: InjectionKey<Ref<ListboxVariants["orientation"]>> =
  Symbol("listbox-orientation");
