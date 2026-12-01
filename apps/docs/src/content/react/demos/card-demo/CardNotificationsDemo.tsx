/** @jsxImportSource react */
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@ark-preset/react";

export default function CardNotificationsDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <a href="#" className="text-sm text-primary hover:underline">
          View all
        </a>
      </CardFooter>
    </Card>
  );
}
