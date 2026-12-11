import { render, fireEvent } from "@testing-library/svelte";
import { DrawerRootProvider, DrawerBase, drawerVariants } from "../src/drawer";
import Example from "./fixtures/drawer-example.svelte";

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
