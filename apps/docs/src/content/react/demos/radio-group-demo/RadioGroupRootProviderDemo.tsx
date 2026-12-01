/** @jsxImportSource react */
import { RadioGroupBase, RadioGroupItem } from "@ark-preset/react";
import { useRadioGroup } from "@ark-ui/react/radio-group";

const paymentMethods = [
  { value: "1", label: "Credit Card" },
  { value: "2", label: "Paypal" },
  { value: "3", label: "Debit" },
];

export default function RadioGroupRootProviderDemo() {
  const radioGroup = useRadioGroup({ defaultValue: "1" });
  return (
    <div className="space-y-4">
      <output className="block text-sm text-muted-foreground">
        Value: {JSON.stringify(radioGroup.value)}
      </output>
      <RadioGroupBase.RootProvider value={radioGroup} orientation="horizontal">
        <RadioGroupBase.Label>Payment Method</RadioGroupBase.Label>
        {paymentMethods.map((method) => (
          <RadioGroupItem key={method.value} value={method.value}>
            {method.label}
          </RadioGroupItem>
        ))}
      </RadioGroupBase.RootProvider>
    </div>
  );
}
