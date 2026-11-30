import { render, fireEvent, waitFor } from "@testing-library/react";
import { Tabs, TabsList, TabsTrigger, TabsContent, TabsBase, tabsVariants } from "../src/tabs";

describe("Tabs", () => {
  it("renders tabs and switches active panel on click", async () => {
    const { getByRole, getByText } = render(
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account settings</TabsContent>
        <TabsContent value="password">Password settings</TabsContent>
      </Tabs>,
    );

    expect(getByText("Account settings")).toBeVisible();
    fireEvent.click(getByRole("tab", { name: "Password" }));
    await waitFor(() => {
      expect(getByRole("tab", { name: "Password" })).toHaveAttribute("aria-selected", "true");
      expect(getByText("Password settings")).toBeVisible();
    });
  });

  it("exports TabsBase parts and tabsVariants", () => {
    expect(TabsBase).toHaveProperty("Root");
    expect(TabsBase).toHaveProperty("RootProvider");
    expect(TabsBase).toHaveProperty("List");
    expect(TabsBase).toHaveProperty("Trigger");
    expect(TabsBase).toHaveProperty("Content");
    expect(TabsBase).toHaveProperty("Indicator");
    expect(typeof tabsVariants).toBe("function");
  });
});
