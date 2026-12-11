import { render } from "@testing-library/svelte";
import { PopoverBase, popoverVariants } from "../src/popover";
import PopoverExample from "./fixtures/popover-example.svelte";

describe("Popover", () => {
  it("renders content when defaultOpen", async () => {
    const { findByText, findByRole } = render(PopoverExample, { defaultOpen: true });
    expect(await findByText("Title")).toBeInTheDocument();
    expect(await findByText("Description")).toBeInTheDocument();
    expect(await findByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not render content when closed", async () => {
    const { findByText } = render(PopoverExample, { defaultOpen: false });
    expect(await findByText("Title")).not.toBeVisible();
  });

  it("exposes base parts and variants", () => {
    expect(PopoverBase).toHaveProperty("Root");
    expect(PopoverBase).toHaveProperty("Content");
    expect(typeof popoverVariants).toBe("function");
  });
});
