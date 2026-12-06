/** @jsxImportSource react */
import { useState } from "react";
import { TagsInput } from "@ark-preset/react";

export default function TagsInputControlledDemo() {
  const [value, setValue] = useState(["Solid"]);
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Tags: {value.join(", ")}</p>
        <TagsInput
          value={value}
          onValueChange={(e: { value: string[] }) => setValue(e.value)}
          label="Frameworks"
        />
      </div>
    </div>
  );
}
