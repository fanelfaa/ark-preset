import fs from "fs-extra";
import os from "os";
import path from "path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../src/mcp/server";

describe("MCP server multi-framework support", () => {
  let client: Client;
  let tmpDir: string;

  beforeEach(async () => {
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "ark-preset-mcp-"));
    const server = await createServer();
    const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
    client = new Client({ name: "test-client", version: "1.0.0" });
    await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
  });

  afterEach(async () => {
    await client.close();
    await fs.remove(tmpDir);
  });

  it("lists react components when framework='react'", async () => {
    const res = await client.callTool({
      name: "ark_preset_list_components",
      arguments: { framework: "react" },
    });
    const text = (res.content as Array<{ text: string }>)[0].text;
    expect(text).toMatch(/Total: (\d+)\/\1 components \(framework: react\)/);
    expect(text).toContain("**button**");
    expect(text).toContain("**select**");
    expect(text).toContain("comp:scroll-area");
  });

  it("gets react component metadata including react template paths", async () => {
    const res = await client.callTool({
      name: "ark_preset_get_component",
      arguments: { component: "select", framework: "react" },
    });
    const text = (res.content as Array<{ text: string }>)[0].text;
    expect(text).toContain("react/select/index.tsx");
    expect(text).toContain("**Component deps:** scroll-area");
  });

  it("adds react component files via ark_preset_add_component", async () => {
    const outDir = path.join(tmpDir, "src", "components", "ui");
    const res = await client.callTool({
      name: "ark_preset_add_component",
      arguments: { component: "button", framework: "react", output: outDir },
    });
    expect(res.isError).not.toBe(true);
    const content = await fs.readFile(path.join(outDir, "button", "index.tsx"), "utf-8");
    expect(content).toContain("@ark-ui/react");
  });

  it("gets react usage examples via ark_preset_get_component_usage", async () => {
    const res = await client.callTool({
      name: "ark_preset_get_component_usage",
      arguments: { component: "button", framework: "react" },
    });
    expect(res.isError).not.toBe(true);
    const text = (res.content as Array<{ text: string }>)[0].text;
    expect(text).toContain("button (react)");
    expect(text).toContain('from "~/components/ui"');
  });

  it.each([
    ["solid", { "solid-js": "1" }, "button/index.tsx"],
    ["react", { react: "19" }, "button/index.tsx"],
    ["vue", { vue: "3" }, "button/button.vue"],
    ["svelte", { svelte: "5" }, "button/button.svelte"],
  ])("auto-detects %s when framework is omitted", async (_fw, deps, file) => {
    await fs.writeJson(path.join(tmpDir, "package.json"), { dependencies: deps });
    const outDir = path.join(tmpDir, "src", "components", "ui");
    const res = await client.callTool({
      name: "ark_preset_add_component",
      arguments: { component: "button", output: outDir },
    });
    expect(res.isError).not.toBe(true);
    expect(await fs.pathExists(path.join(outDir, file))).toBe(true);
  });

  it.each(["solid", "react", "vue", "svelte"])(
    "usage examples for %s contain no MDX leftovers",
    async (fw) => {
      const res = await client.callTool({
        name: "ark_preset_get_component_usage",
        arguments: { component: "dialog", framework: fw },
      });
      const text = (res.content as Array<{ text: string }>)[0].text;
      expect(text).not.toContain("ComponentPreview");
      expect(text).not.toMatch(/-demos\//);
    },
  );
});
