import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "../src/breadcrumb";

describe("Breadcrumb", () => {
  it("renders navigation with links, page, separator and ellipsis", () => {
    const Example = defineComponent({
      setup: () => () =>
        h(Breadcrumb, null, () =>
          h(BreadcrumbList, null, () => [
            h(BreadcrumbItem, null, () => h(BreadcrumbLink, { href: "/" }, () => "Home")),
            h(BreadcrumbSeparator, null, () => "/"),
            h(BreadcrumbItem, null, () => h(BreadcrumbEllipsis)),
            h(BreadcrumbItem, null, () => h(BreadcrumbPage, null, () => "Current")),
          ]),
        ),
    });
    const { getByRole, getByText } = render(Example);
    expect(getByRole("navigation")).toBeInTheDocument();
    expect(getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(getByText("/")).toBeInTheDocument();
    expect(getByText("Current")).toBeInTheDocument();
  });
});
