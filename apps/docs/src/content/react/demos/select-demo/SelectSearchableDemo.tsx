/** @jsxImportSource react */
import { useMemo, useState } from "react";
import { createListCollection } from "@ark-ui/react/select";
import { Select, SelectContent, SelectItem, SelectLabel, SelectTrigger } from "@ark-preset/react";

const allCountries = [
  { label: "Indonesia", value: "id" },
  { label: "Japan", value: "jp" },
  { label: "Singapore", value: "sg" },
  { label: "United States", value: "us" },
];

export default function SelectSearchableDemo() {
  const [query, setQuery] = useState("");

  const collection = useMemo(
    () =>
      createListCollection({
        items: allCountries.filter((c) => c.label.toLowerCase().includes(query.toLowerCase())),
      }),
    [query],
  );

  return (
    <div className="w-full max-w-xs">
      <Select collection={collection} searchable onSearch={setQuery}>
        <SelectLabel>Country</SelectLabel>
        <SelectTrigger placeholder="Search a country" />
        <SelectContent>
          {collection.items.map((item) => (
            <SelectItem key={item.value} item={item}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
