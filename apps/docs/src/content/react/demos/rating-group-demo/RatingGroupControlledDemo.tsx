/** @jsxImportSource react */
import { useState } from "react";
import { RatingGroup } from "@ark-preset/react";

export default function RatingGroupControlledDemo() {
  const [value, setValue] = useState(3);
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-2">Value: {value}</p>
      <RatingGroup count={5} value={value} onValueChange={(e) => setValue(e.value)} />
    </div>
  );
}
