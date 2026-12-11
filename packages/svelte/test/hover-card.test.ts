import { render } from "@testing-library/svelte";
import { HoverCardBase, hoverCardVariants } from "../src/hover-card";
import Example from "./fixtures/hover-card-example.svelte";

describe("HoverCard", () => {
  it("renders the trigger", () => {
    const { getByText } = render(Example, { defaultOpen: false });
    expect(getByText("Hover me")).toBeInTheDocument();
  });

  it("renders content when defaultOpen", async () => {
    const { findByText } = render(Example, { defaultOpen: true });
    expect(await findByText("Content")).toBeInTheDocument();
  });

  it("exposes base parts and variants", () => {
    expect(HoverCardBase).toHaveProperty("Root");
    expect(HoverCardBase).toHaveProperty("RootProvider");
    expect(typeof hoverCardVariants).toBe("function");
  });
});
