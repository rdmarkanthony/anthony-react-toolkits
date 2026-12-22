// loads the library in node (no window/document) and renders every exported component to a string
// usage: pnpm ssr-check
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// props for components that can't render without them, keyed by export name
const _fixtures: Record<string, object> = {};

const _clientCode = /\buse[A-Z]\w*\(|\son[A-Z]\w*=\{/;
const _useClient = /^\s*["']use client["']/;

const _errors: string[] = [];

// function components, plus memo/forwardRef objects
const _isComponent = (name: string, value: unknown) => /^[A-Z]/.test(name) && (typeof value === "function" || (typeof value === "object" && value !== null && "$$typeof" in value));

// interactive component and hook files need "use client" at the top
const _checkDirectives = (dir: string) => {
    for (const _entry of readdirSync(dir, { withFileTypes: true })) {
        const _path = join(dir, _entry.name);
        if (_entry.isDirectory()) _checkDirectives(_path);
        if (!/\.tsx?$/.test(_entry.name)) continue;

        const _code = readFileSync(_path, "utf8");
        if (_clientCode.test(_code) && !_useClient.test(_code)) _errors.push(`${_path}: uses hooks or event handlers, add "use client" at the top`);
    }
};

const _checkRender = async () => {
    // own cache, sharing it breaks a running dev server
    const _server = await createServer({ cacheDir: "node_modules/.vite-ssr-check", server: { middlewareMode: true }, appType: "custom", logLevel: "error" });

    try {
        // step 1: load the library, top-level window/document fails here
        const _library = await _server.ssrLoadModule("/src/index.ts");
        const _components = Object.entries(_library).filter(([name, value]) => _isComponent(name, value));
        if (!_components.length) return console.log("no components exported yet");

        // step 2: render each component, window/document during render fails here
        for (const [_name, _component] of _components) {
            try {
                renderToString(createElement(_component as ComponentType, _fixtures[_name] ?? {}));
                console.log(`✓ ${_name}`);
            } catch (error) {
                _errors.push(`${_name}: ${(error as Error).message}`);
            }
        }
    } catch (error) {
        _errors.push(`src/index.ts failed to load: ${(error as Error).message}`);
    } finally {
        await _server.close();
    }
};

_checkDirectives("src/components");
_checkDirectives("src/hooks");
await _checkRender();

if (_errors.length) {
    console.error(`\n✗ ssr check failed\n${_errors.map((error) => `  ${error}`).join("\n")}`);
    process.exit(1);
}

console.log("\n✓ ssr check passed");
