import { Button } from "@ark-preset/solid";

export default function ButtonEmphasisDemo() {
  return (
    <div class="flex flex-wrap gap-4">
      <Button variant="emphasis">Default</Button>
      <Button variant="emphasis" class="[--button-color:var(--color-blue-600)]">
        Blue
      </Button>
      <Button variant="emphasis" class="[--button-color:var(--color-emerald-600)]">
        Green
      </Button>
      <Button variant="emphasis" class="[--button-color:var(--color-rose-600)]">
        Rose
      </Button>
    </div>
  );
}
