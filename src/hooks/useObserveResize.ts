"use client";

// runs on mount and each time the element's size changes
// usage: const ref = useObserveResize((element) => element.offsetHeight); <div ref={ref}>
import { useEffect, useState } from "react";
import { _event } from "../lib/_event.ts";
import { useLatest } from "./useLatest.ts";

export function useObserveResize<T extends Element = HTMLElement>(callback: (element: T, entry?: ResizeObserverEntry) => void) {
    const [_element, _setElement] = useState<T | null>(null);
    const _callback = useLatest(callback);

    useEffect(() => {
        if (!_element) return;

        return _event.observeResize((entry) => _callback.current(_element, entry), _element);
    }, [_element, _callback]);

    return _setElement;
}
