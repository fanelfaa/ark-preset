import { render } from "@testing-library/react";
import { createListCollection } from "@ark-ui/react";
import {
  Listbox,
  ListboxItem,
  ListboxBase,
  ListboxRootProvider,
  listboxVariants,
} from "../src/listbox";

const collection = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Vue", value: "vue" },
  ],
});

describe("Listbox", () => {
  it("renders options", () => {
    const { getByText, getAllByRole } = render(
      <Listbox collection={collection}>
        {collection.items.map((item) => (
          <ListboxItem key={item.value} item={item}>
            {item.label}
          </ListboxItem>
        ))}
      </Listbox>,
    );
    expect(getByText("React")).toBeInTheDocument();
    expect(getAllByRole("option")).toHaveLength(2);
  });

  it("marks defaultValue as selected", () => {
    const { getAllByRole } = render(
      <Listbox collection={collection} defaultValue={["vue"]}>
        {collection.items.map((item) => (
          <ListboxItem key={item.value} item={item}>
            {item.label}
          </ListboxItem>
        ))}
      </Listbox>,
    );
    expect(getAllByRole("option")[1]).toHaveAttribute("aria-selected", "true");
  });

  it("exposes provider, base parts and variants", () => {
    expect(ListboxRootProvider).toBeDefined();
    expect(ListboxBase).toHaveProperty("Root");
    expect(typeof listboxVariants).toBe("function");
  });
});
