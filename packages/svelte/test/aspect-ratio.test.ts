import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { AspectRatio } from "../src/aspect-ratio";

const text = (s: string) => createRawSnippet(() => ({ render: () => `<span>${s}</span>` }));

describe("AspectRatio", () => {
  it("sets padding from ratio and renders children", () => {
    const { getByText, container } = render(AspectRatio, { ratio: 2, children: text("content") });
    expect(getByText("content")).toBeInTheDocument();
    expect((container.firstElementChild as HTMLElement).style.paddingBottom).toBe("50%");
  });
});
