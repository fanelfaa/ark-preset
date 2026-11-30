/** @jsxImportSource react */
import { Button, createToaster, Toaster } from "@ark-preset/react";

const toaster = createToaster({
  placement: "bottom-end",
});

export default function ToastBasicDemo() {
  return (
    <div>
      <Button onClick={() => toaster.create({ title: "Saved", description: "Changes stored." })}>
        Show Toast
      </Button>
      <Toaster toaster={toaster} />
    </div>
  );
}
