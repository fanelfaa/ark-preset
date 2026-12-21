/** @jsxImportSource react */
import { Button } from "@ark-preset/react";

export default function ButtonDisabledDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <Button disabled>Default</Button>
        <Button variant="secondary" disabled>
          Secondary
        </Button>
        <Button variant="destructive" disabled>
          Destructive
        </Button>
        <Button variant="outline" disabled>
          Outline
        </Button>
        <Button variant="ghost" disabled>
          Ghost
        </Button>
        <Button variant="link" disabled>
          Link
        </Button>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button emphasis disabled>
          Default
        </Button>
        <Button emphasis variant="secondary" disabled>
          Secondary
        </Button>
        <Button emphasis variant="destructive" disabled>
          Destructive
        </Button>
      </div>
    </div>
  );
}
