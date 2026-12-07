import { defineComponent, h } from "vue";
import { render, fireEvent } from "@testing-library/vue";
import {
  Drawer,
  DrawerRootProvider,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerBase,
  drawerVariants,
} from "../src/drawer";

const Example = defineComponent({
  setup: () => () =>
    h(Drawer, { swipeDirection: "start" }, () => [
      h(DrawerTrigger, null, () => "Open"),
      h(DrawerContent, null, () => [
        h(DrawerTitle, null, () => "Title"),
        h(DrawerDescription, null, () => "Description"),
      ]),
    ]),
});

describe("Drawer", () => {
  it("renders trigger and opens content on click", async () => {
    const { getByText, findByText } = render(Example);
    await fireEvent.click(getByText("Open"));
    expect(await findByText("Title")).toBeInTheDocument();
    expect(await findByText("Description")).toBeInTheDocument();
  });

  it("exposes provider, base parts and variants", () => {
    expect(DrawerRootProvider).toBeDefined();
    expect(DrawerBase).toHaveProperty("Root");
    expect(typeof drawerVariants).toBe("function");
  });
});
