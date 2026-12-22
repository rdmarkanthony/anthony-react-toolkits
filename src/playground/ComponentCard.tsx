import { _cx } from "../lib/_cx.ts";
import type { RegistryItem } from "./_registry.ts";

export function ComponentCard({ label, description, utils, ready = false, later = false, demo: Demo, snippet }: RegistryItem) {
    return (
        <li className={_cx("flex flex-col rounded-3xl border border-kit-line p-6 md:p-8", !ready && "border-dashed")}>
            <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className={_cx("font-display text-2xl font-medium tracking-tight", !ready && "text-kit-muted")}>{label}</h3>
                {!ready && <span className="shrink-0 rounded-full bg-kit-surface px-3 py-1 text-xs font-medium text-kit-muted">{later ? "Later" : "Soon"}</span>}
            </div>
            <p className="mb-6 text-kit-muted">{description}</p>
            {Demo && (
                <div className="mb-6 rounded-2xl bg-kit-surface p-3">
                    <Demo />
                </div>
            )}
            {snippet && (
                <pre className="mb-6 rounded-2xl border border-kit-line bg-kit-bg p-4 font-mono text-xs leading-relaxed wrap-anywhere whitespace-pre-wrap text-kit-text">
                    <code>{snippet}</code>
                </pre>
            )}
            <ul className="mt-auto flex flex-wrap gap-2">
                {utils.split(" · ").map((util) => (
                    <li key={util} className="rounded-full border border-kit-line px-3 py-1 font-mono text-xs text-kit-muted">
                        {util}
                    </li>
                ))}
            </ul>
        </li>
    );
}
