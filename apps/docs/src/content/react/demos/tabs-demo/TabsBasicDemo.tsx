/** @jsxImportSource react */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@ark-preset/react";

export default function TabsBasicDemo() {
  return (
    <Tabs defaultValue="account" className="w-full max-w-md">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <p className="text-sm text-muted-foreground">Make changes to your account here.</p>
      </TabsContent>
      <TabsContent value="password">
        <p className="text-sm text-muted-foreground">Update your password and security settings.</p>
      </TabsContent>
    </Tabs>
  );
}
