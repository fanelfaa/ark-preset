import type { InjectionKey, Ref } from "vue";

export const tagsInputDisabledKey: InjectionKey<Ref<boolean | undefined>> =
  Symbol("tags-input-disabled");
