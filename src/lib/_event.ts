// shared resize, scroll and element-size listeners, one browser listener each
// usage: const _off = _event.resize((state) => {}); _off();
export type ResizeState = "init" | "ready" | "resize" | "after";

type ResizeCallback = (state: ResizeState, event?: Event) => void;
type ScrollCallback = (event?: Event) => void;
type ObserveCallback = (entry?: ResizeObserverEntry) => void;

const _resizeState = { listening: false, callbacks: new Set<ResizeCallback>(), timer: 0, width: 0, height: 0 };
const _scrollState = { listening: false, callbacks: new Set<ScrollCallback>(), ticking: false, event: undefined as Event | undefined };
const _observeState = { observer: null as ResizeObserver | null, callbacks: new Map<Element, Set<ObserveCallback>>(), initial: new WeakSet<Element>() };

const _run = <A extends unknown[]>(callbacks: Iterable<(...args: A) => void>, ...args: A) => {
    for (const _callback of callbacks) _callback(...args);
};

// phone address bar: same width, small height change
const _isToolbarResize = () => {
    const _width = window.innerWidth;
    const _height = window.innerHeight;

    if (window.matchMedia("(pointer: coarse)").matches && _width === _resizeState.width && Math.abs(_height - _resizeState.height) < _height * 0.25) return true;

    _resizeState.width = _width;
    _resizeState.height = _height;

    return false;
};

export const _event = {
    // states: init, ready, resize, after
    resize(callback: ResizeCallback) {
        if (!_resizeState.listening) {
            _resizeState.listening = true;
            _resizeState.width = window.innerWidth;
            _resizeState.height = window.innerHeight;

            window.addEventListener("load", (e) => _run(_resizeState.callbacks, "ready", e));

            window.addEventListener("resize", (e) => {
                if (_isToolbarResize()) return;

                _run(_resizeState.callbacks, "resize", e);

                clearTimeout(_resizeState.timer);
                _resizeState.timer = window.setTimeout(() => _run(_resizeState.callbacks, "after", e), 300);
            });
        }

        _resizeState.callbacks.add(callback);

        callback("init");
        if (document.readyState === "complete") callback("ready");

        return () => _event.offResize(callback);
    },
    offResize(callback: ResizeCallback) {
        _resizeState.callbacks.delete(callback);
    },

    scroll(callback: ScrollCallback) {
        if (!_scrollState.listening) {
            _scrollState.listening = true;

            window.addEventListener(
                "scroll",
                (e) => {
                    _scrollState.event = e;
                    if (_scrollState.ticking) return;

                    _scrollState.ticking = true;
                    requestAnimationFrame(() => {
                        _scrollState.ticking = false;
                        _run(_scrollState.callbacks, _scrollState.event);
                    });
                },
                { passive: true },
            );
        }

        _scrollState.callbacks.add(callback);

        callback();

        return () => _event.offScroll(callback);
    },
    offScroll(callback: ScrollCallback) {
        _scrollState.callbacks.delete(callback);
    },

    observeResize(callback: ObserveCallback, element: Element = document.body) {
        _observeState.observer ??= new ResizeObserver((entries) => {
            entries.forEach((entry) => {
                // skip the observer's first call, the callback already ran
                if (_observeState.initial.has(entry.target)) {
                    _observeState.initial.delete(entry.target);
                    return;
                }

                _run(_observeState.callbacks.get(entry.target) ?? [], entry);
            });
        });

        let _callbacks = _observeState.callbacks.get(element);

        if (!_callbacks) {
            _callbacks = new Set();
            _observeState.callbacks.set(element, _callbacks);
            _observeState.initial.add(element);
            _observeState.observer.observe(element);
        }

        _callbacks.add(callback);

        callback();

        return () => _event.offObserveResize(callback, element);
    },
    offObserveResize(callback: ObserveCallback, element: Element = document.body) {
        const _callbacks = _observeState.callbacks.get(element);
        if (!_callbacks) return;

        _callbacks.delete(callback);
        if (_callbacks.size) return;

        _observeState.observer?.unobserve(element);
        _observeState.callbacks.delete(element);
        _observeState.initial.delete(element);
    },
};
