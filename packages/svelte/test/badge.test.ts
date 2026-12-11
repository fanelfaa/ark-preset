import type { PropsFn } from "@ark-ui/svelte";
import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { Badge, badgeVariants } from "../src/badge";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("Badge", () => {
  it("renders children and default variant styles", () => {
    const { getByText } = render(Badge, { children: text("New") });
    expect(getByText("New").parentElement!.className).toContain("bg-primary");
  });

  it("applies variant styles and merges class", () => {
    const { getByText } = render(Badge, {
      variant: "outline",
      class: "custom-badge",
      children: text("Beta"),
    });
    const el = getByText("Beta").parentElement!;
    expect(el.className).toContain("border-border");
    expect(el).toHaveClass("custom-badge");
  });

  it("exports badgeVariants", () => {
    expect(typeof badgeVariants).toBe("function");
  });
});

describe("Badge asChild", () => {
  it("renders the child element with badge classes", () => {
    const asChild = createRawSnippet((propsFn: () => PropsFn<"span">) => ({
      render: () => `<a href="/new" class="${String(propsFn()().class ?? "")}">New</a>`,
    }));
    const { getByRole } = render(Badge, { asChild });
    const link = getByRole("link", { name: "New" });
    expect(link).toHaveAttribute("href", "/new");
    expect(link.className).toContain("bg-primary");
  });
});
