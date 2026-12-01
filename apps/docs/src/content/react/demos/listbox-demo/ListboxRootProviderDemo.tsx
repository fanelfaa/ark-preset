/** @jsxImportSource react */
import { createListCollection } from "@ark-ui/react";
import { useListbox } from "@ark-ui/react/listbox";
import { ListboxBase } from "@ark-preset/react";

const frameworks = createListCollection({
  items: [
    { label: "React", value: "react" },
    { label: "Solid", value: "solid" },
    { label: "Vue", value: "vue" },
  ],
});

export default function ListboxRootProviderDemo() {
  const listbox = useListbox({ collection: frameworks });

  return (
    <ListboxBase.RootProvider value={listbox}>
      <ListboxBase.Content>
        {frameworks.items.map((item) => (
          <ListboxBase.Item key={item.value} item={item}>
            <ListboxBase.ItemText>{item.label}</ListboxBase.ItemText>
            <ListboxBase.ItemIndicator>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </ListboxBase.ItemIndicator>
          </ListboxBase.Item>
        ))}
      </ListboxBase.Content>
    </ListboxBase.RootProvider>
  );
}
