/** @jsxImportSource react */
import { Button } from "@ark-preset/react";

export default function ButtonEmphasisDemo() {
  return (
    <div className="flex flex-wrap gap-4">
      <Button emphasis>Default</Button>
      <Button emphasis variant="secondary">
        Secondary
      </Button>
      <Button emphasis variant="destructive">
        Destructive
      </Button>
      <Button emphasis className="[--btn-c:var(--color-blue-600)]">
        Blue
      </Button>
      <Button emphasis className="[--btn-c:var(--color-emerald-600)]">
        Green
      </Button>
      <Button emphasis className="[--btn-c:var(--color-rose-600)]">
        Rose
      </Button>
    </div>
  );
}
