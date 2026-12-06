/** @jsxImportSource react */
import { TagsInput } from "@ark-preset/react";

export default function TagsInputDisabledDemo() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground mb-2">Disabled tags input</p>
        <TagsInput defaultValue={["React", "Solid"]} label="Frameworks" disabled />
      </div>
    </div>
  );
}
