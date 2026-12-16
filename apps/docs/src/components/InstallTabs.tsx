import type { JSX } from "solid-js";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@ark-preset/solid";

// `cli` and `manual` are Astro named slots, passed to framework islands as props.
export default function InstallTabs(props: { cli?: JSX.Element; manual?: JSX.Element }) {
  return (
    <Tabs defaultValue="cli" class="my-6">
      <TabsList>
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="cli">{props.cli}</TabsContent>
      <TabsContent value="manual">{props.manual}</TabsContent>
    </Tabs>
  );
}
