/** @jsxImportSource react */
import { Button, createToaster, Toaster } from "@ark-preset/react";

const toaster = createToaster({
  placement: "bottom-end",
});

export default function ToastVariantsDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        onClick={() =>
          toaster.success({ title: "Success", description: "Deployed to production." })
        }
      >
        Success
      </Button>
      <Button
        variant="destructive"
        onClick={() => toaster.error({ title: "Error", description: "Something went wrong." })}
      >
        Error
      </Button>
      <Toaster toaster={toaster} />
    </div>
  );
}
