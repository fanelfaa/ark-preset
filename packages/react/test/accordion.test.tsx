import { render } from "@testing-library/react";
import {
  Accordion,
  AccordionItem,
  AccordionItemTrigger,
  AccordionItemContent,
} from "../src/accordion";

describe("Accordion", () => {
  it("renders accordion items", () => {
    const { getByText } = render(
      <Accordion>
        <AccordionItem value="item-1">
          <AccordionItemTrigger>Section 1</AccordionItemTrigger>
          <AccordionItemContent>Content 1</AccordionItemContent>
        </AccordionItem>
      </Accordion>,
    );
    expect(getByText("Section 1")).toBeInTheDocument();
  });

  it("supports multiple expansion", () => {
    const { getByText } = render(
      <Accordion multiple>
        <AccordionItem value="a">
          <AccordionItemTrigger>A</AccordionItemTrigger>
          <AccordionItemContent>Content A</AccordionItemContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionItemTrigger>B</AccordionItemTrigger>
          <AccordionItemContent>Content B</AccordionItemContent>
        </AccordionItem>
      </Accordion>,
    );
    expect(getByText("A")).toBeInTheDocument();
    expect(getByText("B")).toBeInTheDocument();
  });

  it("renders with defaultValue open", () => {
    const { getByText } = render(
      <Accordion defaultValue={["item-1"]}>
        <AccordionItem value="item-1">
          <AccordionItemTrigger>Trigger</AccordionItemTrigger>
          <AccordionItemContent>Open Content</AccordionItemContent>
        </AccordionItem>
      </Accordion>,
    );
    expect(getByText("Open Content")).toBeInTheDocument();
  });
});
