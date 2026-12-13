"use client";

// runs on mount, page load, resize and 300ms after, skips phone toolbar resizes
// usage: useResize((state) => { if (state === "after") ... })
import { useEffect } from "react";
import { _event, type ResizeState } from "../lib/_event.ts";
import { useLatest } from "./useLatest.ts";

export function useResize(callback: (state: ResizeState, event?: Event) => void) {
    const _callback = useLatest(callback);

    useEffect(() => _event.resize((state, event) => _callback.current(state, event)), [_callback]);
}
