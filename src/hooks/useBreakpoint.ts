"use client";

// the widest min-width the window is in, null below all of them, the fallback on the server and while hydrating
// usage: const _breakpoint = useBreakpoint([0, 768, 992]); _breakpoint === 768
import { useCallback, useMemo, useSyncExternalStore } from "react";

export function useBreakpoint(breakpoints: number[], fallback: number | null = null) {
    // a new array each render, so key on its values; widest first for find()
    const _key = [...breakpoints].sort((a, b) => b - a).join(",");
    const _widths = useMemo(() => (_key ? _key.split(",").map(Number) : []), [_key]);

    const _subscribe = useCallback(
        (onChange: () => void) => {
            const _medias = _widths.map((width) => window.matchMedia(`(min-width: ${width}px)`));

            _medias.forEach((media) => media.addEventListener("change", onChange));
            return () => _medias.forEach((media) => media.removeEventListener("change", onChange));
        },
        [_widths]
    );

    return useSyncExternalStore(
        _subscribe,
        () => _widths.find((width) => window.matchMedia(`(min-width: ${width}px)`).matches) ?? null,
        () => fallback
    );
}
