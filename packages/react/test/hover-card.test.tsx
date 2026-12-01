import { render } from "@testing-library/react";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardBase,
  hoverCardVariants,
} from "../src/hover-card";

describe("HoverCard", () => {
  it("renders the trigger", () => {
    const { getByText } = render(
      <HoverCard>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );
    expect(getByText("Hover me")).toBeInTheDocument();
  });

  it("renders content when defaultOpen", async () => {
    const { findByText } = render(
      <HoverCard defaultOpen>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );
    expect(await findByText("Content")).toBeInTheDocument();
  });

  it("exposes base parts and variants", () => {
    expect(HoverCardBase).toHaveProperty("Root");
    expect(HoverCardBase).toHaveProperty("RootProvider");
    expect(typeof hoverCardVariants).toBe("function");
  });
});
