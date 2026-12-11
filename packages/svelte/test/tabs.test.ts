import { render, fireEvent, waitFor } from "@testing-library/svelte";
import { TabsBase, tabsVariants } from "../src/tabs";
import TabsExample from "./fixtures/tabs-example.svelte";

describe("Tabs", () => {
  it("renders tabs and switches active panel on click", async () => {
    const { getByRole, getByText, container } = render(TabsExample);

    expect(getByText("Account settings")).toBeVisible();
    expect(container.querySelector("[data-part='indicator']")).toBeInTheDocument();
    await fireEvent.click(getByRole("tab", { name: "Password" }));
    await waitFor(() => {
      expect(getByRole("tab", { name: "Password" })).toHaveAttribute("aria-selected", "true");
      expect(getByText("Password settings")).toBeVisible();
    });
  });

  it("exports TabsBase parts and tabsVariants", () => {
    for (const part of ["Root", "RootProvider", "List", "Trigger", "Content", "Indicator"]) {
      expect(TabsBase).toHaveProperty(part);
    }
    expect(typeof tabsVariants).toBe("function");
  });
});
