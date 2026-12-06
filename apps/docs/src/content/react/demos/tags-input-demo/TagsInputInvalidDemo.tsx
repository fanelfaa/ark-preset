/** @jsxImportSource react */
import { TagsInput } from "@ark-preset/react";

export default function TagsInputInvalidDemo() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Invalid tags input</p>
        <TagsInput defaultValue={["React", "Solid"]} label="Frameworks" invalid />
      </div>
    </div>
  );
}
