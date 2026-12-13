"use client";

import { _cx, useInview } from "../../index.ts";

export function InviewDemo() {
    const { ref, visible } = useInview<HTMLDivElement>({ once: false, ratio: 0.5 });

    return (
        <div className="h-48 overflow-y-auto rounded-xl bg-white">
            <p className="sticky top-0 bg-white/90 px-4 py-3 text-sm">
                visible: <span className={_cx("font-mono font-medium", visible ? "text-emerald-600" : "text-neutral-400")}>{String(visible)}</span>
            </p>
            <p className="h-56 px-4 text-sm text-neutral-400">Scroll down ↓</p>
            <div ref={ref} className={_cx("mx-4 mb-4 h-24 rounded-lg bg-blue-500 transition duration-500", visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} />
        </div>
    );
}
