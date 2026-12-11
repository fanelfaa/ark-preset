import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import {
  Card,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  cardVariants,
} from "../src/card";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("Card", () => {
  it("renders root with slot classes", () => {
    const { getByTestId } = render(Card, {
      "data-testid": "card",
      class: "my-card",
      children: text("x"),
    });
    const root = getByTestId("card");
    expect(root).toHaveClass("my-card");
    expect(root.className).toContain("rounded-xl");
  });

  it("renders parts with the right tags", () => {
    expect(
      render(CardTitle, { children: text("Title") }).getByText("Title").parentElement!.tagName,
    ).toBe("H3");
    expect(
      render(CardDescription, { children: text("Desc") }).getByText("Desc").parentElement!.tagName,
    ).toBe("P");
    expect(render(CardContent, { children: text("Body") }).getByText("Body")).toBeInTheDocument();
    expect(
      render(CardFooter, { children: text("Footer") }).getByText("Footer"),
    ).toBeInTheDocument();
  });

  it("exports cardVariants", () => {
    expect(typeof cardVariants).toBe("function");
  });
});
