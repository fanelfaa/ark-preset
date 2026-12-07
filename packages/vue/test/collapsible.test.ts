import { defineComponent, h } from "vue";
import { fireEvent, render, waitFor } from "@testing-library/vue";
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
    const Example = defineComponent({
      setup: () => () =>
        h(Collapsible, null, () => [
          h(CollapsibleTrigger, null, () => ["Toggle", h(CollapsibleIndicator)]),
          h(CollapsibleContent, null, () => "Hidden"),
        ]),
    });
    const { getByText, container } = render(Example);

    const trigger = getByText("Toggle").closest("button")!;
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(container.querySelector("[data-part='indicator'] svg")).toBeInTheDocument();
    await fireEvent.click(trigger);
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "true"));
  });

  it("renders open with defaultOpen", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Collapsible, { defaultOpen: true }, () => [
          h(CollapsibleTrigger, null, () => "Toggle"),
          h(CollapsibleContent, null, () => "Shown"),
        ]),
    });
    const { getByText } = render(Example);
    expect(getByText("Shown")).toBeVisible();
  });

  it("exposes base parts and variants", () => {
    expect(CollapsibleBase).toHaveProperty("Root");
    expect(CollapsibleBase).toHaveProperty("RootProvider");
    expect(typeof collapsibleVariants).toBe("function");
  });
});
