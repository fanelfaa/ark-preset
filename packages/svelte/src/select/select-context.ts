export type SelectSearchable = {
  readonly searchable: boolean;
  readonly searchValue: string;
  onSearch: (value: string) => void;
};

export const selectSearchableKey = Symbol("select-searchable");
