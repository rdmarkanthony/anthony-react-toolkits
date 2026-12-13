"use client";

import { useEffect, useRef } from "react";

// keeps the latest callback so effects don't resubscribe on every render
export function useLatest<T>(value: T) {
    const _ref = useRef(value);

    useEffect(() => {
        _ref.current = value;
    });

    return _ref;
}
