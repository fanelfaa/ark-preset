/** @jsxImportSource react */
import { usePopover } from "@ark-ui/react/popover";
import {
  PopoverContent,
  PopoverTrigger,
  PopoverTitle,
  PopoverDescription,
  PopoverBase,
} from "@ark-preset/react";
export default function PopoverRootProviderDemo() {
  const popover = usePopover();

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Open: {JSON.stringify(popover.open)}
      </output>

      <PopoverBase.RootProvider value={popover}>
        <PopoverTrigger>Open Popover</PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Popover Title</PopoverTitle>
          <PopoverDescription>
            This popover state is managed externally via <code>usePopover</code>.
          </PopoverDescription>
        </PopoverContent>
      </PopoverBase.RootProvider>
    </div>
  );
}
