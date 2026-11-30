/** @jsxImportSource react */
import {
  Button,
  Dialog,
  DialogCloseTrigger,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ark-preset/react";

export default function DialogBasicDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>About Ark Preset</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>About Ark Preset</DialogTitle>
          <DialogDescription>
            Ark Preset pairs Ark UI React primitives with tailwind-variants recipes.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogCloseTrigger variant="outline">Close</DialogCloseTrigger>
          <Button>Learn More</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
