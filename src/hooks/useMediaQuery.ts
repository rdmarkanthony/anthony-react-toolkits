"use client";

// true while the media query matches, the fallback on the server and while hydrating
// usage: const _desktop = useMediaQuery("(min-width: 992px)"); useMediaQuery("(hover: hover)")
import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query: string, fallback = false) {
    const _subscribe = useCallback(
        (onChange: () => void) => {
            const _media = window.matchMedia(query);

            _media.addEventListener("change", onChange);
            return () => _media.removeEventListener("change", onChange);
        },
        [query],
    );

    return useSyncExternalStore(
        _subscribe,
        () => window.matchMedia(query).matches,
        () => fallback,
    );
}
