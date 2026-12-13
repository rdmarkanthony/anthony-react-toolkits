"use client";

// runs on mount and once per frame while the window scrolls
// usage: useScroll(() => { ... window.scrollY })
import { useEffect } from "react";
import { _event } from "../lib/_event.ts";
import { useLatest } from "./useLatest.ts";

export function useScroll(callback: (event?: Event) => void) {
    const _callback = useLatest(callback);

    useEffect(() => _event.scroll((event) => _callback.current(event)), [_callback]);
}
