/** @jsxImportSource react */
import { Button } from "@ark-preset/react";

export default function ButtonDisabledDemo() {
  return (
    <div className="flex gap-2">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>
        Outline Disabled
      </Button>
    </div>
  );
}
