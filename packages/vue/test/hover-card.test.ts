import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  HoverCardBase,
  hoverCardVariants,
} from "../src/hover-card";

const makeExample = (defaultOpen: boolean) =>
  defineComponent({
    setup: () => () =>
      h(HoverCard, { defaultOpen }, () => [
        h(HoverCardTrigger, null, () => "Hover me"),
        h(HoverCardContent, null, () => "Content"),
      ]),
  });

describe("HoverCard", () => {
  it("renders the trigger", () => {
    const { getByText } = render(makeExample(false));
    expect(getByText("Hover me")).toBeInTheDocument();
  });

  it("renders content when defaultOpen", async () => {
    const { findByText } = render(makeExample(true));
    expect(await findByText("Content")).toBeInTheDocument();
  });

  it("exposes base parts and variants", () => {
    expect(HoverCardBase).toHaveProperty("Root");
    expect(HoverCardBase).toHaveProperty("RootProvider");
    expect(typeof hoverCardVariants).toBe("function");
  });
});
