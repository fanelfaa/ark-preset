import { fireEvent, render } from "@testing-library/react";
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

describe("Drawer", () => {
  it("renders trigger and opens content on click", async () => {
    const { getByText, findByText } = render(
      <Drawer swipeDirection="start">
        <DrawerTrigger>Open</DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Description</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    );
    fireEvent.click(getByText("Open"));
    expect(await findByText("Title")).toBeInTheDocument();
    expect(await findByText("Description")).toBeInTheDocument();
  });

  it("exposes provider, base parts and variants", () => {
    expect(DrawerRootProvider).toBeDefined();
    expect(DrawerBase).toHaveProperty("Root");
    expect(typeof drawerVariants).toBe("function");
  });
});
