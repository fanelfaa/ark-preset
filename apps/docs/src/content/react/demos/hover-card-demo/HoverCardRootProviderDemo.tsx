/** @jsxImportSource react */
import { useHoverCard } from "@ark-ui/react/hover-card";
import { HoverCardBase } from "@ark-preset/react";

export default function HoverCardRootProviderDemo() {
  const machine = useHoverCard({ openDelay: 200, closeDelay: 100 });
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm text-muted-foreground mb-2">RootProvider pattern</p>
      <HoverCardBase.RootProvider value={machine}>
        <HoverCardBase.Trigger>Hover me</HoverCardBase.Trigger>
        <HoverCardBase.Positioner>
          <HoverCardBase.Content>
            <div className="text-sm">Content controlled via machine</div>
          </HoverCardBase.Content>
        </HoverCardBase.Positioner>
      </HoverCardBase.RootProvider>
    </div>
  );
}
