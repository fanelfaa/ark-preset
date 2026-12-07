import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverBase,
  popoverVariants,
} from "../src/popover";

const makeExample = (defaultOpen: boolean) =>
  defineComponent({
    setup: () => () =>
      h(Popover, { defaultOpen }, () => [
        h(PopoverTrigger, null, () => "Open"),
        h(PopoverContent, null, () => [
          h(PopoverTitle, null, () => "Title"),
          h(PopoverDescription, null, () => "Description"),
        ]),
      ]),
  });

describe("Popover", () => {
  it("renders content when defaultOpen", async () => {
    const { findByText, findByRole } = render(makeExample(true));
    expect(await findByText("Title")).toBeInTheDocument();
    expect(await findByText("Description")).toBeInTheDocument();
    expect(await findByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("does not render content when closed", async () => {
    const { findByText } = render(makeExample(false));
    expect(await findByText("Title")).not.toBeVisible();
  });

  it("exposes base parts and variants", () => {
    expect(PopoverBase).toHaveProperty("Root");
    expect(PopoverBase).toHaveProperty("Content");
    expect(typeof popoverVariants).toBe("function");
  });
});
