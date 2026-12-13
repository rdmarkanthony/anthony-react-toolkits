"use client";

import { _cx, useMediaQuery } from "../../index.ts";

const _queries = [
    { label: "md and up", query: "(min-width: 768px)" },
    { label: "Touch", query: "(pointer: coarse)" },
    { label: "Hover", query: "(hover: hover)" },
    { label: "Reduced motion", query: "(prefers-reduced-motion: reduce)" },
];

function Row({ label, query }: { label: string; query: string }) {
    const _matches = useMediaQuery(query);

    return (
        <li className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-sm">
                {label} <code className="block font-mono text-xs text-neutral-400">{query}</code>
            </span>
            <span className={_cx("rounded-full px-2.5 py-0.5 font-mono text-xs", _matches ? "bg-emerald-100 text-emerald-700" : "bg-neutral-100 text-neutral-500")}>{String(_matches)}</span>
        </li>
    );
}

export function MediaQueryDemo() {
    return (
        <ul className="divide-y divide-neutral-100 rounded-xl bg-white">
            {_queries.map((item) => (
                <Row key={item.query} {...item} />
            ))}
        </ul>
    );
}
