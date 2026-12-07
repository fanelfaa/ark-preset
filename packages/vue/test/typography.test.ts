import { defineComponent, h } from "vue";
import { render } from "@testing-library/vue";
import {
  Heading,
  Paragraph,
  TextLead,
  TextLarge,
  TextSmall,
  TextMuted,
  TextInlineCode,
  TextBlockquote,
  TextList,
  typographyVariants,
} from "../src/typography";

describe("Typography", () => {
  it("renders heading levels 1 through 6 and defaults to h1", () => {
    const Example = defineComponent({
      setup: () => () => [
        h(Heading, { class: "my-h1" }, () => "Default"),
        ...([1, 2, 3, 4, 5, 6] as const).map((level) => h(Heading, { level }, () => `H${level}`)),
      ],
    });
    const { getByText } = render(Example);

    const def = getByText("Default");
    expect(def.tagName).toBe("H1");
    expect(def).toHaveClass("my-h1");
    for (const level of [1, 2, 3, 4, 5, 6]) {
      expect(getByText(`H${level}`).tagName).toBe(`H${level}`);
    }
  });

  it("renders body and inline typography components with expected tags", () => {
    const Example = defineComponent({
      setup: () => () => [
        h(Paragraph, null, () => "Paragraph"),
        h(TextLead, null, () => "Lead"),
        h(TextLarge, null, () => "Large"),
        h(TextSmall, null, () => "Small"),
        h(TextMuted, null, () => "Muted"),
        h(TextInlineCode, null, () => "Code"),
        h(TextBlockquote, null, () => "Quote"),
        h(TextList, null, () => h("li", null, "Item")),
      ],
    });
    const { getByText } = render(Example);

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
