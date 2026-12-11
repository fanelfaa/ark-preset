import { render, fireEvent, waitFor } from "@testing-library/svelte";
import { tooltipVariants } from "../src/tooltip";
import TooltipExample from "./fixtures/tooltip-example.svelte";

describe("Tooltip", () => {
  it("renders the trigger and keeps content hidden by default", () => {
    const { getByText, getByRole } = render(TooltipExample);
    expect(getByText("Hover me")).toBeInTheDocument();
    expect(getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(
      getByText("Tip", { selector: "[data-part=content]" }).closest("[hidden]"),
    ).not.toBeNull();
  });

  it("shows content when open and renders an arrow with useArrow", async () => {
    const { getByText, container } = render(TooltipExample, {
      open: true,
      contentProps: { useArrow: true },
    });
    await waitFor(() => expect(getByText("Tip")).toBeVisible());
    expect(container.ownerDocument.querySelector("[data-part=arrow]")).toBeInTheDocument();
  });

  it("opens on hover", async () => {
    const { getByText } = render(TooltipExample, { openDelay: 0 });
    await fireEvent.pointerMove(getByText("Hover me"));
    await waitFor(() => expect(getByText("Tip")).toBeVisible());
  });

  it("exports tooltipVariants", () => {
    expect(typeof tooltipVariants).toBe("function");
  });
});
