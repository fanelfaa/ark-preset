import { fireEvent, render, waitFor } from "@testing-library/svelte";
import { CollapsibleBase, collapsibleVariants } from "../src/collapsible";
import CollapsibleExample from "./fixtures/collapsible-example.svelte";

describe("Collapsible", () => {
  it("toggles content when the trigger is clicked", async () => {
    const { getByText, container } = render(CollapsibleExample);

    const trigger = getByText("Toggle").closest("button")!;
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("[data-part='indicator'] svg")).toBeInTheDocument();
    await fireEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
  });

  it("renders open with defaultOpen", () => {
    const { getByText } = render(CollapsibleExample, { defaultOpen: true });
    expect(getByText("Content")).toBeVisible();
  });

  it("exposes base parts and variants", () => {
    expect(CollapsibleBase).toHaveProperty("Root");
    expect(CollapsibleBase).toHaveProperty("RootProvider");
    expect(typeof collapsibleVariants).toBe("function");
  });
});
