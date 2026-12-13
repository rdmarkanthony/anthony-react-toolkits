"use client";

import { useState } from "react";
import { _filter } from "../../index.ts";

const _groups = [
    { title: "Layout", items: ["Accordion", "Dropdown", "Header", "Tabs", "Tooltip"] },
    { title: "Sliders", items: ["Deck slider", "Peek slider", "Snap slider"] },
    { title: "Forms", items: ["Date picker", "Range slider", "Select box"] },
];

export function FilterDemo() {
    const [_query, _setQuery] = useState("");

    // groups with no match drop out
    const _results = _groups.map((group) => ({ ...group, items: _filter.list(group.items, _query) })).filter((group) => group.items.length);

    return (
        <div className="rounded-xl bg-white p-4">
            <input
                type="search"
                value={_query}
                onChange={(e) => _setQuery(e.target.value)}
                placeholder="Search"
                className="mb-3 w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
            <div className="h-40 space-y-3 overflow-y-auto text-sm">
                {_results.map((group) => (
                    <div key={group.title}>
                        <p className="mb-1 text-xs font-medium tracking-wide text-neutral-400 uppercase">{group.title}</p>
                        <ul>
                            {group.items.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
                {!_results.length && <p className="text-neutral-400">No match for “{_query}”</p>}
            </div>
        </div>
    );
}
