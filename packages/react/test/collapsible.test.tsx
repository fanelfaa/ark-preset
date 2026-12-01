import { fireEvent, render, waitFor } from "@testing-library/react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleIndicator,
  CollapsibleContent,
  CollapsibleBase,
  collapsibleVariants,
} from "../src/collapsible";

describe("Collapsible", () => {
  it("toggles content when the trigger is clicked", async () => {
    const { getByText } = render(
      <Collapsible>
        <CollapsibleTrigger>
          Toggle
          <CollapsibleIndicator />
        </CollapsibleTrigger>
        <CollapsibleContent>Hidden</CollapsibleContent>
      </Collapsible>,
    );

    const trigger = getByText("Toggle").closest("button")!;
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
  });

  it("renders open with defaultOpen", () => {
    const { getByText } = render(
      <Collapsible defaultOpen>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Shown</CollapsibleContent>
      </Collapsible>,
    );
    expect(getByText("Shown")).toBeVisible();
  });

  it("exposes base parts and variants", () => {
    expect(CollapsibleBase).toHaveProperty("Root");
    expect(CollapsibleBase).toHaveProperty("RootProvider");
    expect(typeof collapsibleVariants).toBe("function");
  });
});
