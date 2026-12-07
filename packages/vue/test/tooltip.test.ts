import { defineComponent, h } from "vue";
import { render, fireEvent, waitFor } from "@testing-library/vue";
import { Tooltip, TooltipTrigger, TooltipContent, tooltipVariants } from "../src/tooltip";

const makeExample = (
  rootProps: Record<string, unknown>,
  contentProps: Record<string, unknown> = {},
) =>
  defineComponent({
    setup: () => () =>
      h(Tooltip, rootProps, () => [
        h(TooltipTrigger, null, () => "Hover me"),
        h(TooltipContent, contentProps, () => "Tip"),
      ]),
  });

describe("Tooltip", () => {
  it("renders the trigger and keeps content hidden by default", () => {
    const { getByText, getByRole } = render(makeExample({}));
    expect(getByText("Hover me")).toBeInTheDocument();
    expect(getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(
      getByText("Tip", { selector: "[data-part=content]" }).closest("[hidden]"),
    ).not.toBeNull();
  });

  it("shows content when open and renders an arrow with useArrow", async () => {
    const { getByText, container } = render(makeExample({ open: true }, { useArrow: true }));
    await waitFor(() => expect(getByText("Tip")).toBeVisible());
    expect(container.ownerDocument.querySelector("[data-part=arrow]")).toBeInTheDocument();
  });

  it("opens on hover", async () => {
    const { getByText } = render(makeExample({ openDelay: 0 }));
    await fireEvent.pointerMove(getByText("Hover me"));
    await waitFor(() => expect(getByText("Tip")).toBeVisible());
  });

  it("exports tooltipVariants", () => {
    expect(typeof tooltipVariants).toBe("function");
  });
});
