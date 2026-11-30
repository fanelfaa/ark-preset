/** @jsxImportSource react */
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@ark-preset/react";

export default function TabsBasicDemo() {
  return (
    <div>
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div className="text-sm text-foreground">
            Make changes to your account here. You can update your profile information.
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div className="text-sm text-foreground">
            Change your password here. After saving, you&apos;ll be logged out.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
