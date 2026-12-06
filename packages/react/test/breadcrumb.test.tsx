import { render } from "@testing-library/react";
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
    const { getByRole, getByText } = render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbItem>
            <BreadcrumbPage>Current</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(getByRole("navigation")).toBeInTheDocument();
    expect(getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(getByText("/")).toBeInTheDocument();
    expect(getByText("Current")).toBeInTheDocument();
  });
});
