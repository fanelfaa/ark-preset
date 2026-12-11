import { render } from "@testing-library/svelte";
import { typographyVariants } from "../src/typography";
import TypographyExample from "./fixtures/typography-example.svelte";

describe("Typography", () => {
  it("renders heading levels 1 through 6 and defaults to h1", () => {
    const { getByText } = render(TypographyExample, { mode: "headings" });

    const def = getByText("Default");
    expect(def.tagName).toBe("H1");
    expect(def).toHaveClass("my-h1");
    for (const level of [1, 2, 3, 4, 5, 6]) {
      expect(getByText(`H${level}`).tagName).toBe(`H${level}`);
    }
  });

  it("renders body and inline typography components with expected tags", () => {
    const { getByText } = render(TypographyExample, { mode: "body" });

    expect(getByText("Paragraph").tagName).toBe("P");
    expect(getByText("Lead").tagName).toBe("P");
    expect(getByText("Large").tagName).toBe("DIV");
    expect(getByText("Small").tagName).toBe("SMALL");
    expect(getByText("Muted").tagName).toBe("P");
    expect(getByText("Code").tagName).toBe("CODE");
    expect(getByText("Quote").tagName).toBe("BLOCKQUOTE");
    expect(getByText("Item").parentElement?.tagName).toBe("UL");
  });

  it("exports typographyVariants", () => {
    expect(typeof typographyVariants).toBe("function");
  });
});
