import { createRef } from "react";
import { render } from "@testing-library/react";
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
    const ref = createRef<HTMLHeadingElement>();
    const { getByText } = render(
      <>
        <Heading ref={ref} className="my-h1">
          Default
        </Heading>
        <Heading level={1}>H1</Heading>
        <Heading level={2}>H2</Heading>
        <Heading level={3}>H3</Heading>
        <Heading level={4}>H4</Heading>
        <Heading level={5}>H5</Heading>
        <Heading level={6}>H6</Heading>
      </>,
    );

    const def = getByText("Default");
    expect(ref.current).toBe(def);
    expect(def.tagName).toBe("H1");
    expect(def).toHaveClass("my-h1");
    expect(getByText("H1").tagName).toBe("H1");
    expect(getByText("H2").tagName).toBe("H2");
    expect(getByText("H3").tagName).toBe("H3");
    expect(getByText("H4").tagName).toBe("H4");
    expect(getByText("H5").tagName).toBe("H5");
    expect(getByText("H6").tagName).toBe("H6");
  });

  it("renders body and inline typography components with expected tags", () => {
    const { getByText } = render(
      <>
        <Paragraph>Paragraph</Paragraph>
        <TextLead>Lead</TextLead>
        <TextLarge>Large</TextLarge>
        <TextSmall>Small</TextSmall>
        <TextMuted>Muted</TextMuted>
        <TextInlineCode>Code</TextInlineCode>
        <TextBlockquote>Quote</TextBlockquote>
        <TextList>
          <li>Item</li>
        </TextList>
      </>,
    );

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
