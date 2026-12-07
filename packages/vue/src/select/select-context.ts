import type { InjectionKey, Ref } from "vue";

export type SelectSearchable = {
  searchable: Ref<boolean>;
  searchValue: Ref<string>;
  onSearch: (value: string) => void;
};

export const selectSearchableKey: InjectionKey<SelectSearchable> = Symbol("select-searchable");
