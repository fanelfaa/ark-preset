/** @jsxImportSource react */
import { useCheckbox } from "@ark-ui/react/checkbox";
import { CheckboxRootProvider, CheckboxLabel } from "@ark-preset/react";

export default function CheckboxRootProviderDemo() {
  const checkbox = useCheckbox({ defaultChecked: true });

  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Checked: {JSON.stringify(checkbox.checked)}
      </output>

      <CheckboxRootProvider value={checkbox}>
        <CheckboxLabel>Subscribe to newsletter</CheckboxLabel>
      </CheckboxRootProvider>
    </div>
  );
}
