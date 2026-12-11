import type { PropsFn } from "@ark-ui/svelte";
import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { Button } from "../src/button";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("Button", () => {
  it("renders children and variant classes", () => {
    const { getByRole } = render(Button, { children: text("Click"), variant: "destructive" });
    expect(getByRole("button").className).toContain("bg-destructive");
  });

  it("lets custom class override conflicting utilities", () => {
    const { getByRole } = render(Button, { children: text("x"), class: "my-btn h-12" });
    expect(getByRole("button")).toHaveClass("my-btn", "h-12");
    expect(getByRole("button").className).not.toContain("h-8");
  });
});

describe("Button asChild", () => {
  it("renders the child element with button classes and merged props", () => {
    const asChild = createRawSnippet((propsFn: () => PropsFn<"button">) => ({
      render: () => `<a href="/docs" class="${String(propsFn()().class ?? "")}">Docs</a>`,
    }));
    const { getByRole } = render(Button, { asChild });
    const link = getByRole("link", { name: "Docs" });
    expect(link).toHaveAttribute("href", "/docs");
    expect(link.className).toContain("inline-flex");
  });
});
