"use client";

import { useState } from "react";
import { useObserveResize, useResize, useScroll, type ResizeState } from "../../index.ts";

export function EventDemo() {
    const [_window, _setWindow] = useState("–");
    const [_state, _setState] = useState<ResizeState>("init");
    const [_scroll, _setScroll] = useState(0);
    const [_box, _setBox] = useState("–");

    useResize((state) => {
        _setState(state);
        _setWindow(`${window.innerWidth} × ${window.innerHeight}`);
    });

    useScroll(() => {
        const _max = document.documentElement.scrollHeight - window.innerHeight;
        _setScroll(_max > 0 ? Math.round((window.scrollY / _max) * 100) : 0);
    });

    const _ref = useObserveResize<HTMLTextAreaElement>((element) => _setBox(`${element.offsetWidth} × ${element.offsetHeight}`));

    const _rows = [
        { label: "Window", value: _window },
        { label: "Resize state", value: _state },
        { label: "Page scrolled", value: `${_scroll}%` },
        { label: "Box", value: _box },
    ];

    return (
        <div className="rounded-xl bg-white">
            <dl className="divide-y divide-neutral-100">
                {_rows.map((row) => (
                    <div key={row.label} className="flex justify-between gap-3 px-4 py-2.5 text-sm">
                        <dt>{row.label}</dt>
                        <dd className="font-mono text-neutral-500">{row.value}</dd>
                    </div>
                ))}
            </dl>
            <div className="p-4 pt-1">
                <textarea ref={_ref} readOnly value="Drag the corner" className="h-16 w-full max-w-full min-w-24 resize rounded-lg border border-neutral-200 p-2 text-sm text-neutral-500" />
            </div>
        </div>
    );
}
