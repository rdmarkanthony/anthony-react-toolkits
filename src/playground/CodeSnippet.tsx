"use client";

import { useEffect, useState } from "react";

// from _share, for when the clipboard is blocked
const _copyFallback = (text: string) => {
    const _field = Object.assign(document.createElement("textarea"), { value: text });
    _field.style.cssText = "position:fixed;opacity:0";
    document.body.append(_field);
    _field.select();
    const _done = document.execCommand("copy");
    _field.remove();

    return _done;
};

type CodeSnippetProps = {
    code: string;
};

export function CodeSnippet({ code }: CodeSnippetProps) {
    const [_label, _setLabel] = useState("Copy");

    // back to "Copy" after 2s
    useEffect(() => {
        if (_label === "Copy") return;

        const _timer = setTimeout(() => _setLabel("Copy"), 2000);
        return () => clearTimeout(_timer);
    }, [_label]);

    const _copy = async () => {
        try {
            await navigator.clipboard.writeText(code);
            _setLabel("Copied");
        } catch {
            _setLabel(_copyFallback(code) ? "Copied" : "Copy failed");
        }
    };

    return (
        <div className="mb-6 overflow-hidden rounded-2xl border border-kit-line bg-kit-surface">
            <div className="flex items-center justify-between border-b border-kit-line py-1.5 pr-2 pl-5 font-mono text-xs text-kit-muted">
                tsx
                <button type="button" onClick={_copy} aria-live="polite" className="cursor-pointer rounded-lg px-3 py-1.5 transition-colors duration-200 hover:bg-neutral-200 hover:text-kit-text">
                    {_label}
                </button>
            </div>
            <pre className="overflow-x-auto p-5 text-sm leading-relaxed">
                <code>{code}</code>
            </pre>
        </div>
    );
}
