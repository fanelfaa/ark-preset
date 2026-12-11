import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { Alert, AlertTitle, AlertDescription, alertVariants } from "../src/alert";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("Alert", () => {
  it("renders title and description with alert role", () => {
    const { getByRole, getByText } = render(Alert, {
      class: "my-alert",
      children: createRawSnippet(() => ({
        render: () => `<div><h5 data-part="t">Heads up</h5><div data-part="d">Details</div></div>`,
      })),
    });
    expect(getByRole("alert")).toHaveClass("my-alert");
    expect(getByText("Heads up")).toBeInTheDocument();
    expect(getByText("Details")).toBeInTheDocument();
  });

  it("renders title and description parts", () => {
    const { getByText } = render(AlertTitle, { children: text("T") });
    expect(getByText("T").parentElement!.tagName).toBe("H5");
    const d = render(AlertDescription, { children: text("D") });
    expect(d.getByText("D")).toBeInTheDocument();
  });

  it("applies the destructive variant classes", () => {
    const { getByRole } = render(Alert, { variant: "destructive", children: text("x") });
    expect(getByRole("alert").className).toContain(
      alertVariants({ variant: "destructive" }).root(),
    );
  });
});
