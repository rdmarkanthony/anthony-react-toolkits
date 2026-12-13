"use client";

// true once the element scrolls into view, or each time with once: false
// usage: const { ref, visible } = useInview({ once: false }); <div ref={ref}>
import { useEffect, useState } from "react";
import { useLatest } from "./useLatest.ts";

type UseInviewOptions = {
    once?: boolean;
    /** 0 to 1, how much of it shows first */
    ratio?: number;
    rootMargin?: string;
    delay?: number;
    onChange?: (visible: boolean) => void;
};

export function useInview<T extends Element = HTMLElement>({ once = true, ratio = 0, rootMargin = "0px", delay = 0, onChange }: UseInviewOptions = {}) {
    const [_element, _setElement] = useState<T | null>(null);
    const [_visible, _setVisible] = useState(false);
    const _onChange = useLatest(onChange);

    useEffect(() => {
        if (!_element) return;

        let _current = false;
        let _timer = 0;

        const _observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry) return;

                const _next = entry.isIntersecting && entry.intersectionRatio >= ratio;
                if (_next === _current) return;

                _current = _next;
                if (_next && once) _observer.disconnect();

                clearTimeout(_timer);
                _timer = window.setTimeout(() => {
                    _setVisible(_next);
                    _onChange.current?.(_next);
                }, delay);
            },
            { rootMargin, threshold: ratio },
        );

        _observer.observe(_element);

        return () => {
            _observer.disconnect();
            clearTimeout(_timer);
        };
    }, [_element, once, ratio, rootMargin, delay, _onChange]);

    return { ref: _setElement, visible: _visible };
}
