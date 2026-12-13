"use client";

import { _cx, useBreakpoint } from "../../index.ts";

const _breakpoints = [0, 640, 768, 1024, 1280];

export function BreakpointDemo() {
    const _breakpoint = useBreakpoint(_breakpoints);

    return (
        <ul className="flex flex-wrap gap-2 rounded-xl bg-white p-4">
            {_breakpoints.map((width) => (
                <li key={width} className={_cx("rounded-full px-3 py-1 font-mono text-xs", width === _breakpoint ? "bg-emerald-100 text-emerald-700" : "bg-neutral-100 text-neutral-500")}>
                    {width}px
                </li>
            ))}
        </ul>
    );
}
