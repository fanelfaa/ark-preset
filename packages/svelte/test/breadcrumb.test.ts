import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "../src/breadcrumb";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("Breadcrumb", () => {
  it("renders navigation", () => {
    const { getByRole } = render(Breadcrumb, { children: text("x") });
    expect(getByRole("navigation")).toHaveAttribute("aria-label", "breadcrumb");
  });

  it("renders link, page, separator and ellipsis", () => {
    const link = render(BreadcrumbLink, { href: "/", children: text("Home") });
    expect(link.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(
      render(BreadcrumbPage, { children: text("Current") }).getByText("Current"),
    ).toBeInTheDocument();
    expect(render(BreadcrumbSeparator, { children: text("/") }).getByText("/")).toBeInTheDocument();
    const sep = render(BreadcrumbSeparator);
    expect(sep.container.querySelector("svg")).toBeInTheDocument();
    const ell = render(BreadcrumbEllipsis);
    expect(ell.container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders list and item", () => {
    const list = render(BreadcrumbList, { children: text("x") });
    expect(list.container.querySelector("ol")).toBeInTheDocument();
    const item = render(BreadcrumbItem, { children: text("x") });
    expect(item.container.querySelector("li")).toBeInTheDocument();
  });
});
