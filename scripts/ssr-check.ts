// loads the library in node (no window/document) and renders every exported component to a string
// usage: pnpm ssr-check
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// props for components that can't render without them, keyed by export name
const fixtures: Record<string, object> = {};

const CLIENT_CODE = /\buse[A-Z]\w*\(|\son[A-Z]\w*=\{/;
const USE_CLIENT = /^\s*["']use client["']/;

const errors: string[] = [];

// function components, plus memo/forwardRef objects
const isComponent = (name: string, value: unknown) => /^[A-Z]/.test(name) && (typeof value === "function" || (typeof value === "object" && value !== null && "$$typeof" in value));

// interactive component files need "use client" at the top
function checkDirectives(dir: string) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) checkDirectives(path);
        if (!entry.name.endsWith(".tsx")) continue;

        const code = readFileSync(path, "utf8");
        if (CLIENT_CODE.test(code) && !USE_CLIENT.test(code)) errors.push(`${path}: uses hooks or event handlers, add "use client" at the top`);
    }
}

async function checkRender() {
    const server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });

    try {
        const library = await server.ssrLoadModule("/src/index.ts");
        const components = Object.entries(library).filter(([name, value]) => isComponent(name, value));

        for (const [name, component] of components) {
            try {
                renderToString(createElement(component as ComponentType, fixtures[name] ?? {}));
                console.log(`✓ ${name}`);
            } catch (error) {
                errors.push(`${name}: ${(error as Error).message}`);
            }
        }

        if (!components.length) console.log("no components exported yet");
    } catch (error) {
        errors.push(`src/index.ts failed to load: ${(error as Error).message}`);
    } finally {
        await server.close();
    }
}

checkDirectives("src/components");
await checkRender();

if (errors.length) {
    console.error(`\n✗ ssr check failed\n${errors.map((error) => `  ${error}`).join("\n")}`);
    process.exit(1);
}

console.log("\n✓ ssr check passed");
