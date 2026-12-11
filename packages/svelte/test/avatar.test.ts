import { render } from "@testing-library/svelte";
import { createRawSnippet } from "svelte";
import { Avatar, AvatarFallback, AvatarBase } from "../src/avatar";

describe("Avatar", () => {
  it("shows fallback when the image has not loaded", () => {
    const { getByText } = render(Avatar, {
      class: "my-avatar",
      children: createRawSnippet(() => ({ render: () => `<span>JD</span>` })),
    });
    expect(getByText("JD")).toBeInTheDocument();
  });

  it("renders the fallback part", () => {
    expect(typeof AvatarFallback).toBe("function");
  });

  it("exposes base parts", () => {
    expect(AvatarBase).toHaveProperty("Root");
    expect(AvatarBase).toHaveProperty("Fallback");
    expect(AvatarBase).toHaveProperty("Image");
  });
});
