/** @jsxImportSource react */
import { useSwitch } from "@ark-ui/react/switch";
import { SwitchRootProvider, SwitchLabel } from "@ark-preset/react";

export default function SwitchRootProviderDemo() {
  const sw = useSwitch({ defaultChecked: true });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Checked: {JSON.stringify(sw.checked)}
      </output>

      <SwitchRootProvider value={sw}>
        <SwitchLabel>Enable notifications</SwitchLabel>
      </SwitchRootProvider>
    </div>
  );
}
