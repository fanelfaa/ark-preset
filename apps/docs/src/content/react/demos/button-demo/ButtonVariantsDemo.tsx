/** @jsxImportSource react */
import { Button } from "@ark-preset/react";

export default function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="emphasis">Emphasis</Button>
      <Button variant="link">Link</Button>
    </div>
  );
}
