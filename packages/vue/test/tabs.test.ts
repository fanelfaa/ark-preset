import { defineComponent, h } from "vue";
import { render, fireEvent, waitFor } from "@testing-library/vue";
import { Tabs, TabsList, TabsTrigger, TabsContent, TabsBase, tabsVariants } from "../src/tabs";

const Example = defineComponent({
  setup: () => () =>
    h(Tabs, { defaultValue: "account" }, () => [
      h(TabsList, null, () => [
        h(TabsTrigger, { value: "account" }, () => "Account"),
        h(TabsTrigger, { value: "password" }, () => "Password"),
      ]),
      h(TabsContent, { value: "account" }, () => "Account settings"),
      h(TabsContent, { value: "password" }, () => "Password settings"),
    ]),
});

describe("Tabs", () => {
  it("renders tabs and switches active panel on click", async () => {
    const { getByRole, getByText, container } = render(Example);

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
