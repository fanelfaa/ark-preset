import { fireEvent, render } from "@testing-library/react";
import { Tooltip, TooltipTrigger, TooltipContent, tooltipVariants } from "../src/tooltip";

describe("Tooltip", () => {
  it("renders the trigger and keeps content hidden by default", () => {
    const { getByText, getByRole } = render(
      <Tooltip>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Tip</TooltipContent>
      </Tooltip>,
    );
    expect(getByText("Hover me")).toBeInTheDocument();
    expect(getByRole("button", { name: "Hover me" })).toBeInTheDocument();
    expect(
      getByText("Tip", { selector: "[data-part=content]" }).closest("[hidden]"),
    ).not.toBeNull();
  });

  it("shows content when open and renders an arrow with useArrow", () => {
    const { getByText, container } = render(
      <Tooltip open>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent useArrow>Tip</TooltipContent>
      </Tooltip>,
    );
    expect(getByText("Tip")).toBeVisible();
    expect(container.ownerDocument.querySelector("[data-part=arrow]")).toBeInTheDocument();
  });

  it("opens on hover", async () => {
    const { getByText } = render(
      <Tooltip openDelay={0}>
        <TooltipTrigger>Hover me</TooltipTrigger>
        <TooltipContent>Tip</TooltipContent>
      </Tooltip>,
    );
    fireEvent.pointerMove(getByText("Hover me"));
    await vi.waitFor(() => expect(getByText("Tip")).toBeVisible());
  });

  it("exports tooltipVariants", () => {
    expect(typeof tooltipVariants).toBe("function");
  });
});
