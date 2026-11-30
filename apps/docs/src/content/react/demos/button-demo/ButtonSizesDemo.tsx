/** @jsxImportSource react */
import { Button } from "@ark-preset/react";

export default function ButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="xs">XS</Button>
      <Button size="sm">SM</Button>
      <Button size="md">MD</Button>
      <Button size="lg">LG</Button>
      <Button size="icon" aria-label="Add">
        +
      </Button>
    </div>
  );
}
