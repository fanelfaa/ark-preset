/** @jsxImportSource react */
import { Fragment } from "react";
import { ScrollArea } from "@ark-preset/react";

const tags = Array.from({ length: 50 }, (_, i) => `v1.2.0-beta.${50 - i}`);

export default function ScrollAreaBasicDemo() {
  return (
    <ScrollArea className="h-[200px] w-[350px] rounded-md border" orientation="vertical">
      <div className="p-4">
        <h4 className="mb-4 text-sm font-medium leading-none">Tags</h4>
        {tags.map((tag) => (
          <Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <div className="my-2 h-px bg-border" />
          </Fragment>
        ))}
      </div>
    </ScrollArea>
  );
}
